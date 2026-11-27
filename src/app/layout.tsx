import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { JsonLd } from '@/components/json-ld';
import { seoRoute } from '@/data/seo-routes';
import { STORE, absoluteUrl } from '@/lib/store';
const homeSeo = seoRoute('/');
export const metadata: Metadata = {
  metadataBase: new URL(STORE.baseUrl),
  title: { default: homeSeo.title, template: `%s | ${STORE.name}` },
  description: homeSeo.description,
  applicationName: STORE.name,
  category: 'health',
  robots: STORE.isPublicSite ? { index: true, follow: true } : { index: false, follow: false },
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  const organization = { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${absoluteUrl('/')}#organization`, name: STORE.name, url: absoluteUrl('/'), description: 'Parafarmacia online española de cuidado personal y bienestar.', ...(STORE.email ? { email: STORE.email } : {}) };
  const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${absoluteUrl('/')}#website`, name: STORE.name, url: absoluteUrl('/'), inLanguage: 'es-ES', publisher: { '@id': `${absoluteUrl('/')}#organization` } };
  return <html lang="es-ES" data-scroll-behavior="smooth" suppressHydrationWarning><body><JsonLd data={[organization, website]}/><a className="skip-link" href="#main">Saltar al contenido</a><SiteHeader/><main id="main">{children}</main><SiteFooter/></body></html>;
}
