import 'server-only';
import { z } from 'zod';

export function appOrigin() {
  const url = new URL(process.env.APP_ORIGIN || 'http://localhost:3000');
  if (url.origin !== process.env.APP_ORIGIN && process.env.APP_ORIGIN) throw new Error('INVALID_APP_ORIGIN');
  if (process.env.APP_ENV === 'production' && url.protocol !== 'https:') throw new Error('HTTPS_REQUIRED');
  return url.origin;
}
export function secureCookies() { return appOrigin().startsWith('https:'); }
export function serverSecret() {
  const secret = process.env.ORDER_SECURITY_SECRET;
  if (!secret || secret.length < 32) throw new Error('SECURITY_NOT_CONFIGURED');
  return secret;
}
export function environment() {
  return z.enum(['development', 'preview', 'production', 'test']).parse(process.env.APP_ENV);
}
export function smtpTransportSettings() {
  const port = Number(process.env.SMTP_PORT);
  if (![465, 587].includes(port)) throw new Error('SMTP_NOT_CONFIGURED');
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const from = z.email().parse(process.env.SMTP_FROM);
  if (!host || !user || !pass) throw new Error('SMTP_NOT_CONFIGURED');
  return { host, port, user, pass, from };
}
export function smtpSettings() {
  const transport = smtpTransportSettings();
  const owner = z.email().parse(process.env.OWNER_EMAIL);
  return { ...transport, owner };
}
export function orderingConfigured() {
  try {
    if (process.env.ORDERING_ENABLED !== 'true' || process.env.COMMERCE_REVIEWED !== 'true'
      || process.env.REGULATED_PRODUCTS_ENABLED !== 'true'
      || process.env.REGULATED_PRODUCTS_REVIEWED !== 'true'
      || !process.env.REGULATED_PRODUCTS_REVIEW_REFERENCE
      || !process.env.DATABASE_URL || !process.env.CHECKOUT_POLICY_VERSION
      || (process.env.EMAIL_WORKER_SECRET?.length || 0) < 32) return false;
    environment(); appOrigin(); serverSecret(); smtpSettings();
    return true;
  } catch { return false; }
}

function databaseName(value: string | undefined) {
  if (!value) return '';
  try { return decodeURIComponent(new URL(value).pathname.replace(/^\//, '')); }
  catch { return ''; }
}

/** Strictly local test checkout; production flags cannot enable this path. */
export function controlledTestOrderingConfigured() {
  try {
    const origin = new URL(appOrigin());
    const sink = z.email().parse(process.env.EMAIL_TEST_RECIPIENT);
    if (!sink || environment() !== 'test' || process.env.VERCEL
      || process.env.NODE_ENV !== 'development'
      || !['localhost', '127.0.0.1', '::1'].includes(origin.hostname)
      || databaseName(process.env.DATABASE_URL) !== 'saludonnet_test'
      || databaseName(process.env.DIRECT_DATABASE_URL) !== 'saludonnet_test'
      || (process.env.EMAIL_WORKER_SECRET?.length || 0) < 32) return false;
    serverSecret(); smtpTransportSettings();
    return true;
  } catch { return false; }
}
