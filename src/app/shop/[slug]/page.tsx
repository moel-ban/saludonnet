import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { JsonLd } from '@/components/json-ld';
import { ProductPurchasePanel } from '@/components/product-purchase-panel';
import { ProductImage } from '@/components/product-image';
import { interactiveCartProduct, storefrontProductBySlug, storefrontProducts } from '@/lib/commerce/catalog';
import { absoluteUrl } from '@/lib/store';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return storefrontProducts.map(product => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = storefrontProductBySlug(slug);
  if (!product) return { title: { absolute: 'Producto no encontrado | saludonnet' }, robots: { index: false, follow: false } };
  return {
    title: { absolute: `${product.name} | saludonnet` },
    description: product.description,
    robots: { index: false, follow: false },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = storefrontProductBySlug(slug);
  if (!product) notFound();
  const cartProduct = interactiveCartProduct(product.id);
  const path = `/shop/${product.slug}`;
  const breadcrumbData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: absoluteUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Catálogo', item: absoluteUrl('/shop') },
      { '@type': 'ListItem', position: 3, name: product.name, item: absoluteUrl(path) },
    ],
  };

  return <><JsonLd data={breadcrumbData}/><div className="wrap detail-page">
    <nav className="breadcrumbs" aria-label="Ruta de navegación"><Link href="/">Inicio</Link><ChevronRight aria-hidden/><Link href="/shop">Catálogo</Link><ChevronRight aria-hidden/><span>{product.name}</span></nav>
    <Link href="/shop" className="back-link"><ArrowLeft size={15}/> Volver al catálogo</Link>
    <div className="detail-grid">
      <div className="detail-media"><div className="detail-photo"><ProductImage src={product.image} alt={product.imageAlt || `Imagen pendiente para ${product.name}`} sizes="(max-width: 780px) calc(100vw - 36px), 48vw" priority className="detail-product-image"/></div></div>
      <section className="detail-copy"><span className="product-category">{product.category}</span><h1>{product.name}</h1><p>{product.description}</p>
         <ProductPurchasePanel id={product.id} variants={cartProduct?.packVariants ?? []}/>
      </section>
    </div>
    {product.longDescription ? <section className="detail-long-copy" dangerouslySetInnerHTML={{ __html: product.longDescription }} /> : null}
    {product.attributes?.length ? <section className="detail-attributes" aria-labelledby="product-attributes-title">
      <h2 id="product-attributes-title">Información del producto</h2>
      <dl>{product.attributes.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    </section> : null}
  </div></>;
}
