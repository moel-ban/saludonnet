import 'server-only';
import { z } from 'zod';
import { products, type Product } from '@/data/products';
import { eligibleProduct, SHIPPING_CENTS, MAX_TOTAL_CENTS, MAX_UNITS } from '@/lib/commerce/catalog';
import { demoVariantDefinitions } from '@/lib/commerce/demo-catalog';
import { checkoutSchema, canTransition, type CheckoutInput, type ManagedStatus } from '@/lib/commerce/validation';
import { database } from './db';
import { environment, orderingConfigured, smtpSettings } from './config';
import { privateHash, tokenHash, RequestError } from './security';
import { event } from './events';

export function priceOrder(input: CheckoutInput, catalog: readonly Product[] = products) {
  const lines = new Set<string>();
  let units = 0;
  const items = input.items.map(item => {
    const product = catalog.find(p => p.id === item.productId);
    const variant = product?.commerce?.variants.find(v => v.id === item.variantId);
    if (!product || !eligibleProduct(product) || !variant?.available) throw new RequestError('PRODUCT_UNAVAILABLE', 409);
    const key = `${item.productId}:${item.variantId}`;
    if (lines.has(key)) throw new RequestError('DUPLICATE_LINE');
    lines.add(key); units += item.quantity;
    return { productId: product.id, productNameSnapshot: product.name, variantId: variant.id,
      variantSnapshot: variant.label, quantity: item.quantity, unitPriceCents: variant.priceCents,
      lineTotalCents: variant.priceCents * item.quantity };
  });
  const subtotalCents = items.reduce((sum, item) => sum + item.lineTotalCents, 0);
  const totalCents = subtotalCents + SHIPPING_CENTS;
  if (units > MAX_UNITS || !Number.isSafeInteger(totalCents) || totalCents > MAX_TOTAL_CENTS) throw new RequestError('ORDER_LIMIT');
  return { items, subtotalCents, shippingCents: SHIPPING_CENTS, totalCents };
}

async function persistOrder(raw: unknown, accessToken: string, catalog: readonly Product[], owner: string, policyVersion: string, queueCustomerReceipt = true) {
  if (!/^[a-f0-9]{64}$/.test(accessToken)) throw new RequestError('SESSION_REQUIRED', 403);
  const parsed = checkoutSchema.safeParse(raw);
  if (!parsed.success) throw new RequestError('INVALID_CHECKOUT');
  const input = parsed.data;
  const db = await database();
  const accessTokenHash = tokenHash(accessToken);
  const requestHash = privateHash(JSON.stringify({ ...input, items: [...input.items].sort((a, b) => `${a.productId}:${a.variantId}`.localeCompare(`${b.productId}:${b.variantId}`)) }));
  const existing = await db.order.findUnique({ where: { idempotencyKey: input.idempotencyKey } });
  const reuse = (order: NonNullable<typeof existing>) => {
    if (order.accessTokenHash !== accessTokenHash || order.requestHash !== requestHash || order.accessExpiresAt <= new Date()) throw new RequestError('IDEMPOTENCY_CONFLICT', 409);
    return { id: order.id, created: false };
  };
  if (existing) return reuse(existing);
  const priced = priceOrder(input, catalog);
  const { items, ...totals } = priced;
  const customer = input.customer;
  try {
    const order = await db.$transaction(async tx => tx.order.create({ data: {
      idempotencyKey: input.idempotencyKey, requestHash, accessTokenHash,
      accessExpiresAt: new Date(Date.now() + 86400000),
      customerName: `${customer.firstName} ${customer.lastName}`,
      customerFirstName: customer.firstName, customerLastName: customer.lastName, customerEmail: customer.email,
      customerPhone: customer.phone, shippingAddress: customer.address, city: customer.city,
      postalCode: customer.postalCode, province: customer.province, countryCode: customer.countryCode,
      ...totals, policyVersion,
      items: { create: items },
      notifications: { create: [
        { recipient: owner, notificationType: 'OWNER_ORDER' as const },
        ...(queueCustomerReceipt ? [{ recipient: customer.email, notificationType: 'CUSTOMER_RECEIPT' as const }] : []),
      ] },
    } }));
    event('ORDER_CREATED', { orderId: order.id });
    event('EMAIL_QUEUED', { orderId: order.id });
    return { id: order.id, created: true };
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
      const raced = await db.order.findUnique({ where: { idempotencyKey: input.idempotencyKey } });
      if (raced) return reuse(raced);
    }
    throw error;
  }
}

export async function createOrder(raw: unknown, accessToken: string, catalog: readonly Product[] = products) {
  if (!orderingConfigured()) throw new RequestError('ORDERING_UNAVAILABLE', 503);
  return persistOrder(raw, accessToken, catalog, smtpSettings().owner, process.env.CHECKOUT_POLICY_VERSION!);
}

export function controlledTestCatalog(): Product[] {
  return products.map(product => {
    const variants = demoVariantDefinitions(product.id);
    if (!variants.length) throw new Error('TEST_PRICE_MISSING');
    return {
      ...product,
      availability: 'disponible',
      published: true,
      commerce: {
        classification: product.id === 'P9' || product.id === 'P10' ? 'higiene' : 'cosmetico',
        reviewedAt: '2026-11-24',
        reviewReference: 'CONTROLLED-TEST-ONLY',
        variants,
      },
    };
  });
}

export async function createControlledTestOrder(raw: unknown, accessToken: string) {
  if (environment() !== 'test') throw new RequestError('TEST_CHECKOUT_DISABLED', 404);
  const sink = process.env.EMAIL_TEST_RECIPIENT?.trim().toLowerCase();
  if (!sink || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sink)) throw new RequestError('TEST_RECIPIENT_REQUIRED', 503);
  // Test orders alert only the verified sink. A customer receipt is not queued
  // because the checkout email may be an unverified QA value.
  return persistOrder(raw, accessToken, controlledTestCatalog(), sink, 'controlled-test-order-v1', false);
}

export async function privateOrder(id: string, accessToken: string) {
  if (!/^[a-f0-9]{64}$/.test(accessToken) || !z.uuid().safeParse(id).success) return null;
  return (await database()).order.findFirst({
    where: { id, accessTokenHash: tokenHash(accessToken), accessExpiresAt: { gt: new Date() } },
    select: { id: true, currency: true, subtotalCents: true, shippingCents: true, totalCents: true,
      status: true, paymentStatus: true, createdAt: true,
      customerFirstName: true, customerLastName: true, customerEmail: true, customerPhone: true,
      shippingAddress: true, postalCode: true, city: true, province: true,
      items: { select: { id: true, productNameSnapshot: true, variantSnapshot: true, quantity: true, unitPriceCents: true, lineTotalCents: true } },
    },
  });
}

// actor authorization is rechecked inside the transaction, even for non-HTTP callers.
export async function changeOrderStatus(id: string, from: ManagedStatus, to: ManagedStatus, actorId: string) {
  if (!canTransition(from, to)) throw new RequestError('INVALID_TRANSITION', 409);
  const db = await database();
  await db.$transaction(async tx => {
    const actor = await tx.adminUser.findFirst({ where: { id: actorId, active: true, role: 'ADMIN' } });
    if (!actor) throw new RequestError('FORBIDDEN', 403);
    const updated = await tx.order.updateMany({ where: { id, status: from }, data: { status: to } });
    if (updated.count !== 1) throw new RequestError('STATUS_CONFLICT', 409);
    await tx.orderStatusEvent.create({ data: { orderId: id, actorId, from, to } });
  });
  event('ADMIN_STATUS_CHANGED', { orderId: id });
}
