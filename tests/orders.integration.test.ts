import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import test from 'node:test';
import nextEnv from '@next/env';
import type { Product } from '../src/data/products';

nextEnv.loadEnvConfig(process.cwd());

const requested = process.env.RUN_ORDER_INTEGRATION_TESTS === 'true';

test('PostgreSQL order transaction, idempotency, outbox and admin authorization', { skip: requested ? false : 'Set RUN_ORDER_INTEGRATION_TESTS=true for an isolated migrated test database.' }, async () => {
  assert.equal(process.env.APP_ENV, 'test', 'Integration tests refuse to run unless APP_ENV=test.');
  assert.ok(process.env.TEST_DATABASE_URL, 'TEST_DATABASE_URL is required.');
  assert.notEqual(process.env.TEST_DATABASE_URL, process.env.DATABASE_URL, 'The test database must be separate from the regular application database.');

  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  process.env.APP_ORIGIN = 'http://localhost:3000';
  process.env.ORDERING_ENABLED = 'true';
  process.env.COMMERCE_REVIEWED = 'true';
  process.env.CHECKOUT_POLICY_VERSION = 'integration-test';
  process.env.ORDER_SECURITY_SECRET = 'integration-test-order-secret-32-bytes-minimum';
  process.env.EMAIL_WORKER_SECRET = 'integration-test-worker-secret-32-bytes-minimum';
  process.env.SMTP_HOST = '127.0.0.1';
  process.env.SMTP_PORT = '465';
  process.env.SMTP_USER = 'integration-test';
  process.env.SMTP_PASSWORD = 'integration-test';
  process.env.SMTP_FROM = 'orders@example.invalid';
  process.env.OWNER_EMAIL = 'owner@example.invalid';
  process.env.EMAIL_DELIVERY_ENABLED = 'false';

  const [{ dbClient }, { createOrder, changeOrderStatus }, { hashPassword }, { tokenHash }, { getAdmin }] = await Promise.all([
    import('../src/lib/server/db'),
    import('../src/lib/server/orders'),
    import('../src/lib/server/passwords'),
    import('../src/lib/server/security'),
    import('../src/lib/server/auth'),
  ]);
  const db = dbClient();
  await db.environmentBinding.upsert({ where: { id: 'orders' }, create: { id: 'orders', environment: 'test' }, update: { environment: 'test' } });

  const fixture: Product = {
    id: `cosmetic-${randomUUID()}`,
    slug: `test-${randomUUID()}`,
    name: 'Cosmético de integración',
    description: 'Fixture permitido y no publicado en la tienda.',
    price: 15,
    currency: 'EUR',
    category: 'Cosmética',
    availability: 'disponible',
    published: true,
    commerce: {
      classification: 'cosmetico',
      reviewedAt: '2026-11-22',
      reviewReference: 'INTEGRATION-TEST-ONLY',
      variants: [{ id: 'standard', label: 'Formato de integración', priceCents: 1500, available: true }],
    },
  };
  const idempotencyKey = randomUUID();
  const accessToken = 'a'.repeat(64);
  let orderId: string | undefined;
  let adminId: string | undefined;

  try {
    const payload = {
      idempotencyKey,
      customer: {
        firstName: 'Cliente', lastName: 'Prueba', email: 'customer@example.invalid', phone: '+34 600 000 000',
        address: 'Calle de integración 1', postalCode: '28001', city: 'Madrid', province: 'Madrid', countryCode: 'ES',
      },
      items: [{ productId: fixture.id, variantId: 'standard', quantity: 2 }],
      acceptTerms: true,
      website: '',
    };
    const first = await createOrder(payload, accessToken, [fixture]);
    orderId = first.id;
    assert.equal(first.created, true);

    const repeated = await createOrder(payload, accessToken, [fixture]);
    assert.equal(repeated.created, false);
    assert.equal(repeated.id, first.id);

    const stored = await db.order.findUniqueOrThrow({ where: { id: first.id }, include: { items: true, notifications: true } });
    assert.equal(stored.customerFirstName, payload.customer.firstName);
    assert.equal(stored.customerLastName, payload.customer.lastName);
    assert.equal(stored.customerEmail, payload.customer.email);
    assert.equal(stored.customerPhone, payload.customer.phone);
    assert.equal(stored.shippingAddress, payload.customer.address);
    assert.equal(stored.postalCode, payload.customer.postalCode);
    assert.equal(stored.city, payload.customer.city);
    assert.equal(stored.province, payload.customer.province);
    assert.equal(stored.shippingCents, 0);
    assert.equal(stored.totalCents, 3000);
    assert.equal(stored.paymentStatus, 'PENDING');
    assert.equal(stored.items[0].unitPriceCents, 1500);
    assert.equal(stored.notifications.length, 2);

    await assert.rejects(
      createOrder({ ...payload, items: [{ productId: 'invalid', variantId: 'standard', quantity: 1 }], idempotencyKey: randomUUID() }, accessToken, [fixture]),
      /PRODUCT_UNAVAILABLE/,
    );

    const admin = await db.adminUser.create({ data: {
      email: `admin-${randomUUID()}@example.invalid`, passwordHash: await hashPassword('integration admin password'),
    } });
    adminId = admin.id;
    const sessionToken = 'b'.repeat(64);
    await db.adminSession.create({ data: { tokenHash: tokenHash(sessionToken), userId: admin.id, expiresAt: new Date(Date.now() + 60_000) } });
    assert.equal((await getAdmin(sessionToken))?.id, admin.id);

    await changeOrderStatus(first.id, 'NEW', 'CONFIRMED', admin.id);
    assert.equal((await db.order.findUniqueOrThrow({ where: { id: first.id } })).status, 'CONFIRMED');
    await assert.rejects(changeOrderStatus(first.id, 'CONFIRMED', 'SHIPPED', randomUUID()), /FORBIDDEN/);
    assert.equal((await db.orderStatusEvent.count({ where: { orderId: first.id } })), 1);
  } finally {
    if (orderId) {
      await db.orderStatusEvent.deleteMany({ where: { orderId } });
      await db.emailOutbox.deleteMany({ where: { orderId } });
      await db.orderItem.deleteMany({ where: { orderId } });
      await db.order.deleteMany({ where: { id: orderId } });
    }
    if (adminId) {
      await db.adminSession.deleteMany({ where: { userId: adminId } });
      await db.adminUser.deleteMany({ where: { id: adminId } });
    }
    await db.$disconnect();
  }
});
