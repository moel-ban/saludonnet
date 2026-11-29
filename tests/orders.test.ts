import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { permittedCatalogProduct, type Product } from '../src/data/products';
import { eligibleProduct, SHIPPING_CENTS } from '../src/lib/commerce/catalog';
import { DEMO_VARIANT_ID, demoPackSizes, demoPackVariantId } from '../src/lib/commerce/demo-catalog';
import { checkoutSchema, canTransition, customerSchema } from '../src/lib/commerce/validation';
import { classifySmtpError, escapeHtml, receipt } from '../src/lib/server/email';
import { controlledTestCatalog, priceOrder } from '../src/lib/server/orders';
import { verifiedPostgresUrl } from '../src/lib/server/db';
import { hashPassword, verifyPassword } from '../src/lib/server/passwords';
import type { Order, OrderItem } from '../src/generated/prisma/client';

const product = (overrides: Partial<Product> = {}): Product => ({
  id: 'cosmetic-1',
  slug: 'cosmetic-1',
  name: 'Cosmético de prueba',
  description: 'Fixture sin datos de clientes ni medicamentos.',
  price: 12.49,
  currency: 'EUR',
  category: 'Cosmética',
  availability: 'disponible',
  published: true,
  commerce: {
    classification: 'cosmetico',
    reviewedAt: '2026-11-22',
    reviewReference: 'TEST-ONLY',
    variants: [{ id: 'standard', label: 'Formato de prueba', priceCents: 1249, available: true }],
  },
  ...overrides,
});

const customer = {
  firstName: 'Ana',
  lastName: 'Prueba',
  email: 'ana@example.invalid',
  phone: '+34 600 000 000',
  address: 'Calle de prueba 1',
  postalCode: '28001',
  city: 'Madrid',
  province: 'Madrid',
  countryCode: 'ES' as const,
};

const checkout = {
  idempotencyKey: '1035bde7-c3fa-4ee2-a465-3ffb4b2ad6cc',
  customer,
  items: [{ productId: 'cosmetic-1', variantId: 'standard', quantity: 2 }],
  acceptTerms: true as const,
  website: '' as const,
};

describe('trusted catalog and checkout validation', () => {
  test('accepts only positively reviewed parafarmacia products', () => {
    assert.equal(eligibleProduct(product()), true);
    assert.equal(eligibleProduct(product({ published: false })), false);
    assert.equal(eligibleProduct(product({ availability: 'agotado' })), false);
    assert.equal(eligibleProduct(product({ commerce: undefined })), false);
    assert.equal(permittedCatalogProduct(product()), true);
    assert.equal(permittedCatalogProduct(product({ commerce: undefined })), false);
  });

  test('calculates all money from server-side integer prices', () => {
    const parsed = checkoutSchema.parse(checkout);
    const priced = priceOrder(parsed, [product()]);
    assert.equal(priced.items[0].unitPriceCents, 1249);
    assert.equal(priced.items[0].lineTotalCents, 2498);
    assert.equal(priced.subtotalCents, 2498);
    assert.equal(priced.shippingCents, SHIPPING_CENTS);
    assert.equal(priced.totalCents, 2498 + SHIPPING_CENTS);
  });

  test('keeps controlled test prices isolated from the production catalog', () => {
    const catalog = controlledTestCatalog();
    assert.equal(catalog.length, 13);
    assert.deepEqual(catalog.map(item => item.id), ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12', 'P13']);
    assert.deepEqual(catalog.map(item => item.commerce?.variants[0].priceCents), [890, 1290, 1190, 990, 990, 690, 490, 590, 390, 290, 995, 995, 995]);
    assert.equal(catalog.every(eligibleProduct), true);
  });

  test('uses approved pack variants without changing the server calculation', () => {
    const catalog = controlledTestCatalog();
    for (const item of catalog) {
      const variants = item.commerce!.variants;
      assert.deepEqual(variants.map(variant => variant.id), [DEMO_VARIANT_ID, ...demoPackSizes.map(demoPackVariantId)]);
      assert.deepEqual(variants.map(variant => variant.unitsPerPack), [1, ...demoPackSizes]);
      assert.equal(variants.every(variant => variant.available), true);
      for (const variant of variants) assert.equal(variant.priceCents, variants[0].priceCents * (variant.unitsPerPack ?? 1));
    }

    const parsed = checkoutSchema.parse({
      ...checkout,
      items: [{ productId: 'P1', variantId: demoPackVariantId(30), quantity: 2 }],
    });
    const priced = priceOrder(parsed, catalog);
    assert.equal(priced.items[0].variantSnapshot, 'Pack de 30 unidades');
    assert.equal(priced.items[0].quantity, 2);
    assert.equal(priced.items[0].unitPriceCents, 26700);
    assert.equal(priced.items[0].lineTotalCents, 53400);
    assert.equal(priced.subtotalCents, 53400);
    assert.equal(priced.totalCents, 53400 + SHIPPING_CENTS);
    assert.equal(checkoutSchema.safeParse({ ...parsed, items: [{ ...parsed.items[0], quantity: 10 }] }).success, true);
    assert.equal(checkoutSchema.safeParse({ ...parsed, items: [{ ...parsed.items[0], quantity: 11 }] }).success, false);
  });

  test('accepts only approved units per pack in verified catalog entries', () => {
    assert.equal(eligibleProduct(product({
      commerce: {
        classification: 'cosmetico', reviewedAt: '2026-11-22', reviewReference: 'TEST-ONLY',
        variants: [{ id: 'standard', label: 'Pack de 30 unidades', priceCents: 1249, available: true, unitsPerPack: 30 }],
      },
    })), true);
    assert.equal(eligibleProduct(product({
      commerce: {
        classification: 'cosmetico', reviewedAt: '2026-11-22', reviewReference: 'TEST-ONLY',
        variants: [{ id: 'standard', label: 'Pack de 5 unidades', priceCents: 1249, available: true, unitsPerPack: 5 }],
      },
    })), false);
  });

  test('rejects browser totals, invalid products, duplicate lines and empty carts', () => {
    assert.equal(checkoutSchema.safeParse({ ...checkout, totalCents: 1 }).success, false);
    assert.equal(checkoutSchema.safeParse({ ...checkout, items: [] }).success, false);
    const parsed = checkoutSchema.parse(checkout);
    assert.throws(() => priceOrder(parsed, []), /PRODUCT_UNAVAILABLE/);
    assert.throws(() => priceOrder({ ...parsed, items: [...parsed.items, ...parsed.items] }, [product()]), /DUPLICATE_LINE/);
  });

  test('rejects malformed customer and anti-bot fields', () => {
    assert.equal(customerSchema.safeParse({ ...customer, postalCode: '99999' }).success, false);
    assert.equal(checkoutSchema.safeParse({ ...checkout, website: 'spam' }).success, false);
  });

  test('requires all eight customer fields independently', () => {
    const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'postalCode', 'city', 'province'] as const;
    for (const field of fields) assert.equal(customerSchema.safeParse({ ...customer, [field]: '' }).success, false, field);
  });
});

describe('order workflow security', () => {
  test('uses explicit certificate and hostname verification for PostgreSQL SSL', () => {
    assert.equal(new URL(verifiedPostgresUrl('postgresql://user:pass@example.neon.tech/db')).searchParams.get('sslmode'), 'verify-full');
    assert.equal(new URL(verifiedPostgresUrl('postgresql://user:pass@example.neon.tech/db?sslmode=require')).searchParams.get('sslmode'), 'verify-full');
    assert.equal(new URL(verifiedPostgresUrl('postgresql://user:pass@example.neon.tech/db?sslmode=verify-full')).searchParams.get('sslmode'), 'verify-full');
    assert.throws(() => verifiedPostgresUrl('postgresql://user:pass@example.neon.tech/db?sslmode=disable'), /DATABASE_SSL_REQUIRED/);
    assert.throws(() => verifiedPostgresUrl('postgresql://user:pass@example.neon.tech/db?sslmode=no-verify'), /DATABASE_SSL_REQUIRED/);
  });

  test('allows only controlled status transitions', () => {
    assert.equal(canTransition('NEW', 'CONFIRMED'), true);
    assert.equal(canTransition('CONFIRMED', 'SHIPPED'), true);
    assert.equal(canTransition('SHIPPED', 'COMPLETED'), true);
    assert.equal(canTransition('COMPLETED', 'NEW'), false);
    assert.equal(canTransition('CANCELLED', 'CONFIRMED'), false);
  });

  test('escapes email HTML and classifies bounded retry failures', () => {
    assert.equal(escapeHtml('<script>"x" & y</script>'), '&lt;script&gt;&quot;x&quot; &amp; y&lt;/script&gt;');
    assert.deepEqual(classifySmtpError({ responseCode: 451 }), { category: 'SMTP_REJECTED', retry: true, uncertain: false });
    assert.deepEqual(classifySmtpError({ responseCode: 550 }), { category: 'SMTP_REJECTED', retry: false, uncertain: false });
    assert.deepEqual(classifySmtpError({ code: 'EAUTH' }), { category: 'SMTP_AUTH', retry: false, uncertain: false });
    assert.deepEqual(classifySmtpError({ code: 'ETIMEDOUT', command: 'DATA' }), { category: 'DELIVERY_UNCERTAIN', retry: false, uncertain: true });
  });

  test('uses only the canonical UUID in owner email and exposes no identifier to the customer', () => {
    const emailOrder: Order & { items: OrderItem[] } = {
      id: '542cdaac-1709-42ea-bd2b-0587f5700a6b',
      idempotencyKey: '1035bde7-c3fa-4ee2-a465-3ffb4b2ad6cc', requestHash: 'private-request-hash',
      accessTokenHash: 'private-access-hash', accessExpiresAt: new Date('2026-11-25T10:00:00Z'),
      customerName: 'Ana Prueba', customerFirstName: 'Ana', customerLastName: 'Prueba',
      customerEmail: 'ana@example.invalid', customerPhone: '+34 600 000 000',
      shippingAddress: 'Calle de prueba 1', postalCode: '28001', city: 'Madrid', province: 'Madrid', countryCode: 'ES',
      currency: 'EUR', subtotalCents: 2498, shippingCents: 0, totalCents: 2498,
      status: 'NEW', paymentStatus: 'PENDING', paymentMethod: 'CASH_ON_DELIVERY', policyVersion: 'controlled-test-order-v1',
      createdAt: new Date('2026-11-24T10:00:00Z'), updatedAt: new Date('2026-11-24T10:00:00Z'),
      items: [{ id: '3d92fc3f-c8b2-40f5-9880-650dd31c104d', orderId: '542cdaac-1709-42ea-bd2b-0587f5700a6b',
        productId: 'cosmetic-1', productNameSnapshot: 'Cosmético de prueba', variantId: 'standard',
        variantSnapshot: 'Formato de prueba', quantity: 2, unitPriceCents: 1249, lineTotalCents: 2498 }],
    };
    const message = receipt(emailOrder, true);
    assert.equal(message.subject, '[PRUEBA] Nuevo pedido — saludonnet');
    assert.equal(message.text.includes(emailOrder.id), true);
    assert.equal(message.html.includes(emailOrder.id), true);
    for (const value of ['Ana', 'Prueba', 'ana@example.invalid', '+34 600 000 000', 'Calle de prueba 1', '28001', 'Madrid', 'Cosmético de prueba', 'GRATIS', '24,98']) {
      assert.equal(message.text.includes(value), true, value);
      assert.equal(message.html.includes(escapeHtml(value)), true, value);
    }
    assert.equal(message.text.includes(emailOrder.requestHash), false);
    assert.equal(message.html.includes(emailOrder.accessTokenHash), false);

    const customerMessage = receipt(emailOrder, false);
    assert.equal(customerMessage.subject, '[PRUEBA] Confirmación de pedido — saludonnet');
    assert.equal(customerMessage.text.includes(emailOrder.id), false);
    assert.equal(customerMessage.html.includes(emailOrder.id), false);
    assert.match(customerMessage.text, /Nuestro equipo ha recibido tu pedido y se pondrá en contacto contigo para confirmarlo\./);
  });

  test('hashes and verifies administrator passwords', async () => {
    const password = 'correct horse battery staple';
    const hash = await hashPassword(password);
    assert.equal(await verifyPassword(password, hash), true);
    assert.equal(await verifyPassword('incorrect password value', hash), false);
  });
});
