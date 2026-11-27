'use client';

import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/components/cart-provider';
import { CheckoutSteps } from '@/components/checkout-steps';
import { ProductImage } from '@/components/product-image';
import { SHIPPING_CENTS } from '@/lib/commerce/catalog';
import { moneyFromCents } from '@/lib/store';

export default function CartPage() {
  const { items, update, clear, subtotalCents, count, hydrated } = useCart();
  if (!hydrated) return <div className="wrap narrow-page"><div className="page-intro"><span className="kicker dark">CESTA</span><h1>Cargando tu selección</h1><p>Recuperando los datos guardados durante esta sesión.</p></div></div>;

  return <div className="wrap narrow-page">
    <div className="page-intro">
      <span className="kicker dark">RESUMEN DEL PEDIDO · PASO 1 DE 3</span>
      <h1>Resumen del pedido</h1>
      <p>Comprueba cada presentación y ajusta las cantidades antes de continuar.</p>
    </div>
    <CheckoutSteps current={1}/>
    {!items.length ? <div className="empty-state">
      <ShoppingBag aria-hidden/>
      <h2>Tu cesta está vacía</h2>
      <p>Explora los productos disponibles en el catálogo.</p>
      <Link href="/shop" className="button button-green">Ir al catálogo</Link>
    </div> : <>
      <div className="cart-notice compact-notice"><strong>Selección guardada en este navegador.</strong> Revisa los productos y los datos de entrega antes de confirmar el pedido.</div>
      <div className="cart-layout">
        <section className="cart-items" aria-labelledby="cart-items-title">
          <div className="cart-items-heading"><h2 id="cart-items-title">Artículos seleccionados</h2><button type="button" onClick={clear}>Vaciar selección</button></div>
          {items.map(({ lineId, product, variant, quantity }) => <article key={lineId} className="cart-row" data-cart-item={product.id} data-cart-variant={variant.id}>
            <Link className="cart-thumb" href={`/shop/${product.slug}`}>
              <ProductImage src={product.primaryImage} alt={`Envase fotografiado de ${product.displayName}`} sizes="120px"/>
            </Link>
            <div className="cart-item-info">
              <span className="product-category">{product.productName}</span>
              <Link className="product-name" href={`/shop/${product.slug}`}>{product.displayName}</Link>
              <span className="cart-variant-label">{variant.label}</span>
              <div className="cart-line-pricing"><span>{moneyFromCents(variant.priceCents)} {(variant.unitsPerPack ?? 1) > 1 ? `por pack (${variant.unitsPerPack} unidades)` : 'por unidad'}</span><strong>Subtotal: {moneyFromCents(variant.priceCents * quantity)}</strong></div>
              <div className="quantity">
                <button type="button" aria-label={`Reducir cantidad de ${product.displayName}`} onClick={() => update(lineId, quantity - 1)}><Minus size={14}/></button>
                <output aria-live="polite">{quantity}</output>
                <button type="button" aria-label={`Aumentar cantidad de ${product.displayName}`} onClick={() => update(lineId, quantity + 1)}><Plus size={14}/></button>
              </div>
            </div>
            <button type="button" className="remove-button" aria-label={`Eliminar ${product.displayName}, ${variant.label}, de la cesta`} onClick={() => update(lineId, 0)}><Trash2 size={17}/></button>
          </article>)}
        </section>
        <aside className="order-summary" data-cart-count={count}>
          <h2>Resumen</h2>
          <div className="summary-line"><span>Subtotal ({count} {count === 1 ? 'artículo' : 'artículos'})</span><strong>{moneyFromCents(subtotalCents)}</strong></div>
          <div className="summary-line"><span>Envío</span><strong className="free-shipping">GRATIS · {moneyFromCents(SHIPPING_CENTS)}</strong></div>
          <div className="summary-line summary-total"><span>Total del pedido</span><strong>{moneyFromCents(subtotalCents + SHIPPING_CENTS)}</strong></div>
          <p>Envío gratuito. El total corresponde únicamente a los productos seleccionados.</p>
          <Link href="/checkout" className="button button-green wide">Finalizar pedido</Link>
          <Link href="/shop" className="continue-shopping">Continuar comprando</Link>
        </aside>
      </div>
    </>}
  </div>;
}
