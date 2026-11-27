const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

function getSiteUrl() {
  if (!configuredSiteUrl) return null;
  try {
    const url = new URL(configuredSiteUrl);
    const localHost = ['localhost', '127.0.0.1', '0.0.0.0'].includes(url.hostname);
    return url.protocol === 'https:' && !localHost ? url : null;
  } catch {
    return null;
  }
}

const publicSiteUrl = getSiteUrl();
const configuredContactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
const contactEmail = configuredContactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configuredContactEmail) && !configuredContactEmail.endsWith('@example.com')
  ? configuredContactEmail
  : null;

export const STORE = {
  name: 'saludonnet',
  tag: 'Información clara sobre salud sexual masculina.',
  email: contactEmail,
  currency: 'EUR',
  locale: 'es-ES',
  shippingThreshold: 75,
  baseUrl: publicSiteUrl?.origin || 'http://localhost:3000',
  publicBaseUrl: publicSiteUrl?.origin || null,
  isPublicSite: Boolean(publicSiteUrl),
  hasVerifiedContactEmail: Boolean(contactEmail),
};

export function absoluteUrl(path: string) {
  return STORE.publicBaseUrl ? new URL(path, STORE.publicBaseUrl).toString() : path;
}

export function money(amount: number) {
  return new Intl.NumberFormat(STORE.locale, { style: 'currency', currency: STORE.currency }).format(amount);
}

export function moneyFromCents(amountCents: number) {
  return money(amountCents / 100);
}
