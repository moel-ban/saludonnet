import { NextRequest, NextResponse, after } from 'next/server';
import { randomUUID } from 'node:crypto';
import { controlledTestOrderingConfigured, orderingConfigured } from '@/lib/server/config';
import { purchasableProducts, SHIPPING_CENTS } from '@/lib/commerce/catalog';
import { CHECKOUT_COOKIE, cookieOptions } from '@/lib/server/auth';
import { checkOrigin, clientIdentity, errorResponse, privateHeaders, rateLimit, readJson, RequestError, token } from '@/lib/server/security';
import { createControlledTestOrder, createOrder } from '@/lib/server/orders';
import { processOutbox } from '@/lib/server/email';
import { event } from '@/lib/server/events';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const localHosts = new Set(['localhost', '127.0.0.1', '::1']);

function controlledTestRequest(request: NextRequest) {
  return localHosts.has(request.nextUrl.hostname) && controlledTestOrderingConfigured();
}

export function GET(request: NextRequest) {
  const testEnabled = controlledTestRequest(request);
  const enabled = testEnabled || (orderingConfigured() && purchasableProducts().some(p => p.commerce?.variants.some(v => v.available)));
  const response = NextResponse.json({ enabled, shippingCents: SHIPPING_CENTS, paymentMethod: 'CASH_ON_DELIVERY' }, { headers: privateHeaders });
  const existing = request.cookies.get(CHECKOUT_COOKIE)?.value;
  if (enabled && !/^[a-f0-9]{64}$/.test(existing || '')) response.cookies.set(CHECKOUT_COOKIE, token(), cookieOptions(86400));
  return response;
}

export async function POST(request: NextRequest) {
  const requestId = randomUUID();
  event('CHECKOUT_RECEIVED', { requestId });
  try {
    checkOrigin(request);
    const controlledTest = controlledTestRequest(request);
    if (!controlledTest && !orderingConfigured()) throw new RequestError('ORDERING_UNAVAILABLE', 503);
    const client = clientIdentity(request);
    if (client !== 'shared') await rateLimit('checkout-client', client, 10, 600);
    await rateLimit('checkout-global', 'all', 100, 600);
    const accessToken = request.cookies.get(CHECKOUT_COOKIE)?.value || '';
    // The checkout cookie gives each browser a private bucket even when there is
    // no trusted proxy header; the global bucket caps cookie rotation abuse.
    await rateLimit('checkout-session', accessToken, 5, 600);
    const body = await readJson(request);
    const result = controlledTest
      ? await createControlledTestOrder(body, accessToken)
      : await createOrder(body, accessToken);
    after(async () => {
      try {
        await processOutbox(controlledTest ? 1 : 2, controlledTest
          ? { orderId: result.id, notificationType: 'OWNER_ORDER', runMaintenance: false }
          : {});
      } catch { event('EMAIL_FAILED', { orderId: result.id, category: 'WORKER_UNAVAILABLE' }); }
    });
    event('CHECKOUT_SUCCESS', { requestId, orderId: result.id });
    return NextResponse.json({ ok: true, orderId: result.id, paymentStatus: 'PENDING' }, { status: result.created ? 201 : 200, headers: privateHeaders });
  } catch (error) {
    event(error instanceof RequestError && error.status < 500 ? 'VALIDATION_FAILED' : 'ORDER_CREATE_FAILED', { requestId, category: error instanceof RequestError ? error.code : 'DATABASE_OR_CONFIGURATION' });
    return errorResponse(error);
  }
}
