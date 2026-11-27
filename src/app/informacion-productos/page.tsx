import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import { informationalCatalog } from '@/lib/informational-catalog';

export const metadata: Metadata = {
  title: { absolute: 'Fichas informativas de productos | saludonnet' },
  description: 'Fichas informativas no comerciales sobre productos de salud sexual masculina: composición declarada, límites de verificación y seguridad.',
  robots: { index: false, follow: true },
};

export default function InformationalProductsPage() {
  return <div className="wrap shop-page shop-page-wide">
    <nav className="breadcrumbs shop-breadcrumbs" aria-label="Ruta de navegación">
      <Link href="/">Inicio</Link><ChevronRight aria-hidden/><span>Fichas informativas</span>
    </nav>
    <div className="page-intro">
      <span className="kicker dark">FICHAS INFORMATIVAS</span>
      <h1>Información de productos</h1>
      <p>Contenido documental no comercial. Estas fichas no ofrecen precio, existencias ni compra.</p>
    </div>
    <div className="catalog-preview-note">
      <strong>Sin oferta comercial.</strong>
      <span>Las fichas describen composición declarada, límites de verificación y seguridad. No sustituyen el prospecto ni la consulta profesional.</span>
    </div>
    <div className="catalog-grid">
      {informationalCatalog.map(product => (
        <ProductCard
          key={product.id}
          product={product}
          informational={product.informational}
          variant="catalog"
        />
      ))}
    </div>
    <section className="shop-seo-content" aria-labelledby="informational-index-title">
      <div>
        <span className="kicker dark">LÍMITES DE ESTA INFORMACIÓN</span>
        <h2 id="informational-index-title">Fichas no comerciales</h2>
        <p>Estas páginas organizan información verificable y advierten de las incógnitas. No son fichas de venta, no contienen precio y no ofrecen existencias.</p>
      </div>
      <div className="faq-list">
        <details>
          <summary>¿Por qué no hay precio ni botón de compra?<span aria-hidden>+</span></summary>
          <p>Porque los productos descritos son medicamentos o referencias no autorizadas para venta online en España. La ficha es solo informativa.</p>
        </details>
        <details>
          <summary>¿Dónde puedo consultar la ficha completa?<span aria-hidden>+</span></summary>
          <p>En cada ficha individual se detallan composición declarada, fabricante, presentación, autorización, seguridad y fuentes consultadas.</p>
        </details>
        <details>
          <summary>¿Esta información sustituye una consulta médica?<span aria-hidden>+</span></summary>
          <p>No. No realiza diagnósticos ni indica tratamientos individuales. Ante cualquier duda, consulta con un profesional sanitario.</p>
        </details>
      </div>
    </section>
  </div>;
}
