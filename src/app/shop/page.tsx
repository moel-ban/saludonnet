import { Suspense } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ShopCatalog } from '@/components/shop-catalog';
import { JsonLd } from '@/components/json-ld';
import { metadataFor } from '@/lib/seo';
import { absoluteUrl } from '@/lib/store';

export const metadata = metadataFor('/shop');

const shopFaqs: readonly (readonly [string, string])[] = [
  ['¿Qué productos pueden aparecer en el catálogo?', 'Únicamente categorías permitidas de parafarmacia, como cosmética e higiene, después de una revisión manual.'],
  ['¿Cómo se confirma la disponibilidad?', 'La disponibilidad definitiva se comprueba durante la preparación del pedido.'],
  ['¿Cómo se paga el pedido?', 'El importe se abona contra reembolso al recibirlo; no se realiza ningún cobro online.'],
];

export default function ShopPage() {
  const structuredData = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${absoluteUrl('/shop')}#webpage`, url: absoluteUrl('/shop'), name: 'Catálogo de saludonnet', inLanguage: 'es-ES', isPartOf: { '@id': `${absoluteUrl('/')}#website` } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'saludonnet', item: absoluteUrl('/') }, { '@type': 'ListItem', position: 2, name: 'Catálogo', item: absoluteUrl('/shop') }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: shopFaqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
  ];

  return <><JsonLd data={structuredData}/><div className="wrap shop-page shop-page-wide">
    <nav className="breadcrumbs shop-breadcrumbs" aria-label="Ruta de navegación"><Link href="/">Inicio</Link><ChevronRight aria-hidden/><span>Catálogo</span></nav>
    <div className="page-intro"><span className="kicker dark">CATÁLOGO</span><h1>Catálogo de saludonnet</h1><p>Consulta productos de cuidado personal y parafarmacia y prepara tu pedido.</p></div>
    <div className="catalog-preview-note"><strong>Pago contra reembolso.</strong><span>El pedido se abona al recibirlo y la disponibilidad definitiva se confirma durante la preparación.</span></div>
    <div id="categorias"><Suspense fallback={<p>Cargando el catálogo…</p>}><ShopCatalog/></Suspense></div>
    <section className="shop-seo-content" aria-labelledby="shop-verification-title">
      <div><span className="kicker dark">INFORMACIÓN Y VERIFICACIÓN</span><h2 id="shop-verification-title">Un catálogo limitado a parafarmacia</h2><p>Las referencias pertenecen a categorías permitidas de cuidado personal, cosmética e higiene. No vendemos medicamentos.</p></div>
      <div className="faq-list">{shopFaqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden>+</span></summary><p>{answer}</p></details>)}</div>
    </section>
  </div></>;
}
