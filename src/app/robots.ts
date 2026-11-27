import type { MetadataRoute } from 'next';
import { STORE } from '@/lib/store';

export default function robots(): MetadataRoute.Robots {
  if (!STORE.isPublicSite) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/admin/',
        '/api/',
        '/cart',
        '/carrito',
        '/checkout',
        '/order-confirmation',
      ],
    },
    sitemap: `${STORE.publicBaseUrl}/sitemap.xml`,
    host: STORE.publicBaseUrl || undefined,
  };
}
