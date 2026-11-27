import Link from 'next/link';
import { cookies } from 'next/headers';
import { CheckCircle2 } from 'lucide-react';
import { privateOrder } from '@/lib/server/orders';
import { CHECKOUT_COOKIE } from '@/lib/server/auth';
import { moneyFromCents } from '@/lib/store';
export const dynamic = 'force-dynamic';
export default async function OrderConfirmationPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const id = (await searchParams).id;
  const value = (await cookies()).get(CHECKOUT_COOKIE)?.value;
  let order = null;
  let unavailable = false;
  try { if (id && value) order = await privateOrder(id, value); } catch { unavailable = true; }
  if (!order) return <div className="wrap confirmation-page"><h1>{unavailable ? 'El resumen no está disponible temporalmente' : 'No hay un pedido accesible en esta sesión'}</h1><p>{unavailable ? 'Si recibiste una confirmación, el pedido puede estar registrado. Vuelve a cargar esta página; no envíes otro pedido.' : 'Usa el navegador desde el que enviaste el pedido para consultar su resumen.'}</p><Link href="/carrito" className="button button-green">Volver a la cesta</Link></div>;
  return <div className="wrap confirmation-page"><CheckCircle2 className="confirmation-icon" aria-hidden/><span className="kicker dark">PEDIDO REGISTRADO</span><h1>Tu pedido se ha registrado correctamente</h1>
    <p>Nuestro equipo ha recibido tu pedido y se pondrá en contacto contigo para confirmarlo.</p>
    <section className="checkout-review"><h2>Datos del cliente y entrega</h2><dl className="checkout-review-details">
      <div><dt>Nombre</dt><dd>{order.customerFirstName} {order.customerLastName}</dd></div>
      <div><dt>Contacto</dt><dd>{order.customerEmail}<br/>{order.customerPhone}</dd></div>
      <div><dt>Dirección</dt><dd>{order.shippingAddress}<br/>{order.postalCode} {order.city}, {order.province}</dd></div>
    </dl></section>
    <div className="confirmation-layout"><section className="confirmation-items"><h2>Resumen del pedido</h2>{order.items.map(i => <article key={i.id}><div><strong>{i.productNameSnapshot}</strong><p>{i.variantSnapshot} · {i.quantity} × {moneyFromCents(i.unitPriceCents)}</p></div><strong>{moneyFromCents(i.lineTotalCents)}</strong></article>)}</section>
      <aside className="order-summary"><div className="summary-line"><span>Subtotal</span><strong>{moneyFromCents(order.subtotalCents)}</strong></div><div className="summary-line"><span>Envío</span><strong className={order.shippingCents === 0 ? 'free-shipping' : undefined}>{order.shippingCents === 0 ? `GRATIS · ${moneyFromCents(0)}` : moneyFromCents(order.shippingCents)}</strong></div><div className="summary-line summary-total"><span>Total del pedido</span><strong>{moneyFromCents(order.totalCents)}</strong></div></aside></div>
    <p>La preparación y disponibilidad se confirmarán por separado.</p><Link href="/shop" className="button button-green">Volver al catálogo</Link>
  </div>;
}
