import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { products } from '../src/data/products';
import { eligibleProduct, SHIPPING_CENTS } from '../src/lib/commerce/catalog';
import { DEMO_VARIANT_ID, demoCartProduct, demoPackSizes, demoPackVariantId, demoPriceCentsByProductId, demoVariantDefinitions, priceDemoOrder } from '../src/lib/commerce/demo-catalog';
import { checkoutSchema } from '../src/lib/commerce/validation';

const customer = {
  firstName: 'Cliente', lastName: 'Demostración', email: 'demo@example.invalid',
  phone: '+34 600 000 000', address: 'Calle de prueba 1', postalCode: '28001',
  city: 'Madrid', province: 'Madrid', countryCode: 'ES' as const,
};

describe('P1–P13 local commerce demonstration', () => {
  test('keeps the exact thirteen IDs and fixed cent prices', () => {
    assert.deepEqual(products.map(product => product.id), ['P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9', 'P10', 'P11', 'P12', 'P13']);
    assert.deepEqual(demoPriceCentsByProductId, { P1: 890, P2: 1290, P3: 1190, P4: 990, P5: 990, P6: 690, P7: 490, P8: 590, P9: 390, P10: 290, P11: 995, P12: 995, P13: 995 });
    assert.equal(products.every(product => eligibleProduct(product)), true);
  });

  test('resolves demo variants without changing production eligibility', () => {
    for (const product of products) {
      const demo = demoCartProduct(product.id);
      assert.equal(demo?.mode, 'demo');
      assert.equal(demo?.packVariants[0].id, DEMO_VARIANT_ID);
      assert.equal(demo?.packVariants[0].priceCents, demoPriceCentsByProductId[product.id as keyof typeof demoPriceCentsByProductId]);
      assert.equal(eligibleProduct(product), true);
    }
  });

  test('exposes approved 10, 20 and 30 unit pack variants from the same fixtures', () => {
    for (const product of products) {
      const variants = demoVariantDefinitions(product.id);
      const base = demoPriceCentsByProductId[product.id as keyof typeof demoPriceCentsByProductId];
      assert.deepEqual(variants.map(variant => variant.id), [DEMO_VARIANT_ID, ...demoPackSizes.map(demoPackVariantId)]);
      assert.deepEqual(variants.map(variant => variant.unitsPerPack), [1, ...demoPackSizes]);
      assert.equal(variants.every(variant => variant.available), true);
      for (const variant of variants) assert.equal(variant.priceCents, base * (variant.unitsPerPack ?? 1));
      assert.deepEqual(demoCartProduct(product.id)?.packVariants.map(variant => variant.id), variants.map(variant => variant.id));
    }
  });

  test('consolidates trusted demo totals from the central price map', () => {
    const input = checkoutSchema.parse({
      idempotencyKey: '1035bde7-c3fa-4ee2-a465-3ffb4b2ad6cc', customer,
      items: [
        { productId: 'P1', variantId: DEMO_VARIANT_ID, quantity: 2 },
        { productId: 'P10', variantId: DEMO_VARIANT_ID, quantity: 3 },
      ],
      acceptTerms: true, website: '',
    });
    const priced = priceDemoOrder(input);
    assert.equal(priced.items[0].lineTotalCents, 1780);
    assert.equal(priced.items[1].lineTotalCents, 870);
    assert.equal(priced.subtotalCents, 2650);
    assert.equal(priced.subtotalCents + SHIPPING_CENTS, 2650);
  });

  test('prices selected packs as pack price times packs ordered while keeping the cap', () => {
    const parse = (quantity: number) => checkoutSchema.parse({
      idempotencyKey: '1035bde7-c3fa-4ee2-a465-3ffb4b2ad6cc', customer,
      items: [{ productId: 'P1', variantId: demoPackVariantId(20), quantity }],
      acceptTerms: true, website: '',
    });
    const priced = priceDemoOrder(parse(2));
    assert.equal(priced.items[0].variantLabel, 'Pack de 20 unidades');
    assert.equal(priced.items[0].unitsPerPack, 20);
    assert.equal(priced.items[0].quantity, 2);
    assert.equal(priced.items[0].unitPriceCents, 17800);
    assert.equal(priced.items[0].lineTotalCents, 35600);
    assert.equal(priced.subtotalCents, 35600);
    assert.equal(checkoutSchema.safeParse({ ...parse(1), items: [{ ...parse(1).items[0], quantity: 10 }] }).success, true);
    assert.equal(checkoutSchema.safeParse({ ...parse(1), items: [{ ...parse(1).items[0], quantity: 11 }] }).success, false);
  });

  test('rejects unknown variants and duplicate demo lines', () => {
    const base = checkoutSchema.parse({
      idempotencyKey: '1035bde7-c3fa-4ee2-a465-3ffb4b2ad6cc', customer,
      items: [{ productId: 'P1', variantId: DEMO_VARIANT_ID, quantity: 1 }],
      acceptTerms: true, website: '',
    });
    assert.throws(() => priceDemoOrder({ ...base, items: [{ ...base.items[0], variantId: 'unknown' }] }), /DEMO_PRODUCT_UNAVAILABLE/);
    assert.throws(() => priceDemoOrder({ ...base, items: [...base.items, ...base.items] }), /DEMO_DUPLICATE_LINE/);
  });
});
