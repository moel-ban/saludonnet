import type { Metadata } from 'next';
import { seoRoute } from '@/data/seo-routes';
import { STORE, absoluteUrl } from './store';

export function metadataFor(path: string): Metadata {
  const route = seoRoute(path);
  const canIndex = STORE.isPublicSite && route.indexable;

  return {
    title: { absolute: route.title },
    description: route.description,
    alternates: STORE.isPublicSite && route.indexable ? { canonical: path } : undefined,
    robots: canIndex
      ? { index: true, follow: true }
      : { index: false, follow: STORE.isPublicSite && route.path === '/shop' },
    openGraph: {
      type: 'website',
      locale: 'es_ES',
      siteName: STORE.name,
      title: route.title,
      description: route.description,
      url: STORE.isPublicSite ? absoluteUrl(path) : undefined,
      images: [{ url: '/images/hero/hero-pareja-bienestar.webp', width: 1672, height: 941, alt: 'Pareja adulta conversando sobre bienestar y salud sexual' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: route.title,
      description: route.description,
      images: ['/images/hero/hero-pareja-bienestar.webp'],
    },
  };
}

export function structuredUrl(path: string) {
  return absoluteUrl(path);
}
