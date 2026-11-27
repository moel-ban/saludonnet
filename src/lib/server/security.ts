import 'server-only';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import type { NextRequest } from 'next/server';
import { appOrigin, serverSecret } from './config';
import { database } from './db';

export class RequestError extends Error {
  constructor(public code: string, public status = 400) { super(code); }
}
export const token = () => randomBytes(32).toString('hex');
export const tokenHash = (value: string) => createHash('sha256').update(value).digest('hex');
export const privateHash = (value: string) => createHmac('sha256', serverSecret()).update(value).digest('hex');
export function equalSecret(a: string, b: string) {
  return timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
}
export function checkOrigin(request: Request) {
  if (request.headers.get('origin') !== appOrigin() || request.headers.get('sec-fetch-site') === 'cross-site') throw new RequestError('ORIGIN_REJECTED', 403);
}
export async function readJson(request: Request, max = 16384): Promise<unknown> {
  const mediaType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
  if (mediaType !== 'application/json') throw new RequestError('JSON_REQUIRED', 415);
  if (Number(request.headers.get('content-length') || 0) > max) throw new RequestError('BODY_TOO_LARGE', 413);
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError('INVALID_BODY');
  let bytes = 0;
  const chunks: Uint8Array[] = [];
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      bytes += part.value.byteLength;
      if (bytes > max) { await reader.cancel(); throw new RequestError('BODY_TOO_LARGE', 413); }
      chunks.push(part.value);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch (error) {
    if (error instanceof RequestError) throw error;
    throw new RequestError('INVALID_JSON');
  }
}

export async function rateLimit(scope: string, identity: string, limit: number, windowSeconds: number) {
  const db = await database();
  const start = Math.floor(Date.now() / (windowSeconds * 1000));
  const key = privateHash(`${scope}:${identity}:${start}`);
  const expiresAt = new Date((start + 1) * windowSeconds * 1000);
  const rows = await db.$queryRaw<Array<{ count: number }>>`
    INSERT INTO "RateLimitBucket" ("key", "count", "expiresAt") VALUES (${key}, 1, ${expiresAt})
    ON CONFLICT ("key") DO UPDATE SET "count" = LEAST("RateLimitBucket"."count" + 1, 1000000)
    RETURNING "count"`;
  if (rows[0].count > limit) throw new RequestError('RATE_LIMITED', 429);
}
export function clientIdentity(request: NextRequest) {
  // Configure only when the reverse proxy OVERWRITES this header and direct access is blocked.
  const header = process.env.TRUSTED_CLIENT_IP_HEADER;
  return header ? request.headers.get(header)?.slice(0, 100) || 'shared' : 'shared';
}
export const privateHeaders = { 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex, nofollow' };
export function errorResponse(error: unknown) {
  const known = error instanceof RequestError;
  return Response.json({ ok: false, code: known ? error.code : 'SERVICE_UNAVAILABLE' }, {
    status: known ? error.status : 503,
    headers: { ...privateHeaders, ...(known && error.status === 429 ? { 'Retry-After': '600' } : {}) },
  });
}
