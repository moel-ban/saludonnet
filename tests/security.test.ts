import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import nextConfig from '../next.config';
import { checkoutSchema } from '../src/lib/commerce/validation';
import { cookieOptions } from '../src/lib/server/auth';
import { checkOrigin, equalSecret, errorResponse, readJson, RequestError } from '../src/lib/server/security';

describe('request and session security', () => {
  test('requires the exact configured origin for browser mutations', () => {
    const previous = process.env.APP_ORIGIN;
    try {
      process.env.APP_ORIGIN = 'https://saludonnet.example';
      assert.doesNotThrow(() => checkOrigin(new Request('https://saludonnet.example/api/checkout', {
        headers: { origin: 'https://saludonnet.example', 'sec-fetch-site': 'same-origin' },
      })));
      for (const headers of [
        new Headers(),
        new Headers({ origin: 'https://attacker.example', 'sec-fetch-site': 'cross-site' }),
        new Headers({ origin: 'https://saludonnet.example.attacker.example', 'sec-fetch-site': 'same-site' }),
      ]) {
        assert.throws(
          () => checkOrigin(new Request('https://saludonnet.example/api/checkout', { headers })),
          (error: unknown) => error instanceof RequestError && error.code === 'ORIGIN_REJECTED' && error.status === 403,
        );
      }
    } finally {
      if (previous === undefined) delete process.env.APP_ORIGIN; else process.env.APP_ORIGIN = previous;
    }
  });

  test('uses hardened cookies and constant-time-compatible secret comparison', () => {
    const previous = process.env.APP_ORIGIN;
    try {
      process.env.APP_ORIGIN = 'https://saludonnet.example';
      assert.deepEqual(cookieOptions(60), { httpOnly: true, secure: true, sameSite: 'strict', priority: 'high', path: '/', maxAge: 60 });
      assert.equal(equalSecret('Bearer known-secret', 'Bearer known-secret'), true);
      assert.equal(equalSecret('Bearer wrong-secret', 'Bearer known-secret'), false);
    } finally {
      if (previous === undefined) delete process.env.APP_ORIGIN; else process.env.APP_ORIGIN = previous;
    }
  });

  test('enforces JSON media type and bounded request bodies', async () => {
    const valid = await readJson(new Request('https://saludonnet.example/api/test', {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: '{"ok":true}',
    }), 64);
    assert.deepEqual(valid, { ok: true });

    await assert.rejects(
      readJson(new Request('https://saludonnet.example/api/test', { method: 'POST', body: '{}' })),
      (error: unknown) => error instanceof RequestError && error.code === 'JSON_REQUIRED' && error.status === 415,
    );
    await assert.rejects(
      readJson(new Request('https://saludonnet.example/api/test', {
        method: 'POST', headers: { 'content-type': 'application/jsonp' }, body: '{}',
      })),
      (error: unknown) => error instanceof RequestError && error.code === 'JSON_REQUIRED' && error.status === 415,
    );
    await assert.rejects(
      readJson(new Request('https://saludonnet.example/api/test', {
        method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ value: 'x'.repeat(128) }),
      }), 64),
      (error: unknown) => error instanceof RequestError && error.code === 'BODY_TOO_LARGE' && error.status === 413,
    );
  });

  test('returns generic errors without leaking exception details', async () => {
    const response = errorResponse(new Error('database-password-must-not-leak'));
    assert.equal(response.status, 503);
    const body = await response.text();
    assert.equal(body.includes('database-password-must-not-leak'), false);
    assert.deepEqual(JSON.parse(body), { ok: false, code: 'SERVICE_UNAVAILABLE' });
  });
});

describe('checkout attack-surface regression', () => {
  const valid = {
    idempotencyKey: '1035bde7-c3fa-4ee2-a465-3ffb4b2ad6cc',
    customer: {
      firstName: 'Ana', lastName: 'Prueba', email: 'ana@example.invalid', phone: '+34 600 000 000',
      address: 'Calle de prueba 1', postalCode: '28001', city: 'Madrid', province: 'Madrid', countryCode: 'ES',
    },
    items: [{ productId: 'P1', variantId: 'demo-unit', quantity: 1 }],
    acceptTerms: true,
    website: '',
  };

  test('rejects mass assignment, client totals, invalid quantities and unsupported countries', () => {
    assert.equal(checkoutSchema.safeParse(valid).success, true);
    assert.equal(checkoutSchema.safeParse({ ...valid, totalCents: 1 }).success, false);
    assert.equal(checkoutSchema.safeParse({ ...valid, status: 'COMPLETED' }).success, false);
    assert.equal(checkoutSchema.safeParse({ ...valid, items: [{ ...valid.items[0], quantity: 999 }] }).success, false);
    assert.equal(checkoutSchema.safeParse({ ...valid, customer: { ...valid.customer, countryCode: 'US' } }).success, false);
  });
});

test('configures site-wide browser protections and no-store sensitive routes', async () => {
  const config = nextConfig as { headers?: () => Promise<Array<{ source: string; headers: Array<{ key: string; value: string }> }>> };
  assert.ok(config.headers);
  const rules = await config.headers();
  const global = rules.find(rule => rule.source === '/:path*');
  assert.ok(global);
  const headers = new Map(global.headers.map(header => [header.key.toLowerCase(), header.value]));
  for (const name of ['content-security-policy', 'referrer-policy', 'x-content-type-options', 'x-frame-options', 'permissions-policy']) {
    assert.ok(headers.has(name), name);
  }
  const csp = headers.get('content-security-policy') || '';
  for (const directive of ["default-src 'self'", "object-src 'none'", "frame-ancestors 'none'", "base-uri 'self'", "form-action 'self'"]) {
    assert.equal(csp.includes(directive), true, directive);
  }
  for (const source of ['/admin/:path*', '/order-confirmation', '/checkout', '/api/:path*']) {
    const rule = rules.find(item => item.source === source);
    assert.ok(rule, source);
    assert.equal(rule.headers.some(header => header.key === 'Cache-Control' && header.value === 'private, no-store'), true, source);
  }
});
