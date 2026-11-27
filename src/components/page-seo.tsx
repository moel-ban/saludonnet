import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { seoRoute } from '@/data/seo-routes';
import { absoluteUrl } from '@/lib/store';
import { JsonLd } from './json-ld';

export function PageStructuredData({ path, label }: { path: string; label: string }) {
  const route = seoRoute(path);
  const data = [
    { '@context': 'https://schema.org', '@type': route.schema, '@id': `${absoluteUrl(path)}#webpage`, url: absoluteUrl(path), name: route.title, description: route.description, inLanguage: 'es-ES', isPartOf: { '@id': `${absoluteUrl('/')}#website` }, publisher: { '@id': `${absoluteUrl('/')}#organization` } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'saludonnet', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: label, item: absoluteUrl(path) },
    ] },
  ];
  return <JsonLd data={data}/>;
}

export function PageBreadcrumb({ label }: { label: string }) {
  return <nav className="breadcrumbs editorial-breadcrumbs" aria-label="Ruta de navegación"><Link href="/">Inicio</Link><ChevronRight aria-hidden/><span>{label}</span></nav>;
}
