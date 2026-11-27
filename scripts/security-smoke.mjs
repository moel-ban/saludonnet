const baseUrl = process.argv[2] || 'http://127.0.0.1:3000';
const origin = new URL(baseUrl).origin;
const check = (condition, message) => { if (!condition) throw new Error(message); };
const json = async response => ({ response, body: await response.json() });
const sameOriginHeaders = { Origin: origin, 'Sec-Fetch-Site': 'same-origin' };

const homepage = await fetch(baseUrl);
const csp = homepage.headers.get('content-security-policy') || '';
for (const directive of ["default-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "form-action 'self'"]) {
  check(csp.includes(directive), `Missing CSP directive: ${directive}`);
}
check(homepage.headers.get('x-content-type-options') === 'nosniff', 'Missing MIME-sniffing protection.');
check(homepage.headers.get('x-frame-options') === 'DENY', 'Missing clickjacking protection.');
check(Boolean(homepage.headers.get('permissions-policy')), 'Missing Permissions-Policy.');

const admin = await fetch(`${baseUrl}/admin/orders`, { redirect: 'manual' });
check(admin.status === 307 && admin.headers.get('location')?.endsWith('/admin/login'), 'Unauthenticated admin page access was not redirected.');
check(admin.headers.get('cache-control')?.includes('no-store'), 'Admin response is not marked no-store.');

for (const endpoint of ['/api/admin/orders/', '/api/admin/consultations/']) {
  const result = await json(await fetch(`${baseUrl}${endpoint}${crypto.randomUUID()}`, {
    method: 'PATCH', headers: { ...sameOriginHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: 'NEW', to: 'CONFIRMED' }),
  }));
  check(result.response.status === 401 && result.body.code === 'UNAUTHORIZED', `Protected endpoint accepted an unauthenticated request: ${endpoint}`);
}

for (const endpoint of ['/api/internal/email-outbox', '/api/internal/consultation-outbox']) {
  const result = await json(await fetch(`${baseUrl}${endpoint}`, { method: 'POST' }));
  check(result.response.status === 401 && result.body.code === 'UNAUTHORIZED', `Internal worker endpoint is not protected: ${endpoint}`);
}

const crossOrigin = await json(await fetch(`${baseUrl}/api/checkout`, {
  method: 'POST', headers: { Origin: 'https://attacker.example', 'Sec-Fetch-Site': 'cross-site', 'Content-Type': 'application/json' }, body: '{}',
}));
check(crossOrigin.response.status === 403 && crossOrigin.body.code === 'ORIGIN_REJECTED', 'Cross-origin checkout mutation was not rejected.');
check(!crossOrigin.response.headers.get('access-control-allow-origin'), 'API unexpectedly enables cross-origin reads.');

const checkoutStatus = await fetch(`${baseUrl}/api/checkout`);
const checkoutCookie = checkoutStatus.headers.get('set-cookie')?.split(';', 1)[0];
check(checkoutCookie, 'Controlled checkout did not issue a private session cookie.');
check(checkoutStatus.headers.get('cache-control')?.includes('no-store'), 'Checkout API is not marked no-store.');
const checkoutHeaders = { ...sameOriginHeaders, Cookie: checkoutCookie, 'Content-Type': 'application/json' };
const validPayload = {
  idempotencyKey: crypto.randomUUID(),
  customer: {
    firstName: 'Cliente', lastName: 'Seguridad', email: 'security@example.invalid', phone: '+34 600 000 000',
    address: 'Calle de prueba 1', postalCode: '28001', city: 'Madrid', province: 'Madrid', countryCode: 'ES',
  },
  items: [{ productId: 'P1', variantId: 'demo-unit', quantity: 1 }], acceptTerms: true, website: '',
};

const manipulated = await json(await fetch(`${baseUrl}/api/checkout`, {
  method: 'POST', headers: checkoutHeaders, body: JSON.stringify({ ...validPayload, totalCents: 1, status: 'COMPLETED' }),
}));
check(manipulated.response.status === 400 && manipulated.body.code === 'INVALID_CHECKOUT', 'Checkout accepted mass assignment or a client total.');

const unavailable = await json(await fetch(`${baseUrl}/api/checkout`, {
  method: 'POST', headers: checkoutHeaders,
  body: JSON.stringify({ ...validPayload, idempotencyKey: crypto.randomUUID(), items: [{ productId: 'unknown-product', variantId: 'unknown', quantity: 1 }] }),
}));
check(unavailable.response.status === 409 && unavailable.body.code === 'PRODUCT_UNAVAILABLE', 'Checkout accepted an unknown product or client-controlled price source.');

const wrongMedia = await json(await fetch(`${baseUrl}/api/checkout`, {
  method: 'POST', headers: { ...sameOriginHeaders, Cookie: checkoutCookie, 'Content-Type': 'text/plain' }, body: '{}',
}));
check(wrongMedia.response.status === 415 && wrongMedia.body.code === 'JSON_REQUIRED', 'Checkout accepted a non-JSON request.');

const oversized = await json(await fetch(`${baseUrl}/api/checkout`, {
  method: 'POST', headers: checkoutHeaders, body: JSON.stringify({ value: 'x'.repeat(17000) }),
}));
check(oversized.response.status === 413 && oversized.body.code === 'BODY_TOO_LARGE', 'Checkout accepted an oversized request.');

const unsupportedMethod = await fetch(`${baseUrl}/api/checkout`, { method: 'PUT' });
check(unsupportedMethod.status === 405, 'Checkout accepted an unsupported HTTP method.');

const privateSummary = await fetch(`${baseUrl}/order-confirmation?id=${crypto.randomUUID()}`);
const summaryHtml = await privateSummary.text();
check(privateSummary.status === 200, 'Private summary fallback did not render safely.');
check(!/security@example\.invalid|Calle de prueba|SON-[A-F0-9]+/.test(summaryHtml), 'Unauthenticated confirmation exposed order data.');

let rateLimited = false;
for (let attempt = 0; attempt < 12; attempt += 1) {
  const login = await fetch(`${baseUrl}/api/admin/login`, {
    method: 'POST', headers: { ...sameOriginHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'rate-limit@example.invalid', password: 'invalid-password' }),
  });
  if (login.status === 429) { rateLimited = true; break; }
}
check(rateLimited, 'Admin login brute-force protection did not activate.');

console.log('Security API smoke passed: headers, auth, worker secrets, CSRF/CORS, validation, size limits, method restrictions, private summaries, and login rate limiting.');
