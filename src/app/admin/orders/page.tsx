import Link from 'next/link';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ADMIN_COOKIE, getAdmin } from '@/lib/server/auth';
import { database } from '@/lib/server/db';
import { moneyFromCents } from '@/lib/store';
import { statusLabels } from '@/lib/commerce/validation';
import { consultationStatusLabels } from '@/lib/consultation-validation';
import { ConsultationActions } from '@/components/admin-consultation-actions';
import { AdminLogout, CopyOrderDetails, OrderActions } from '@/components/admin-order-actions';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const unavailable = <div className="wrap checkout-page"><h1>Administración no disponible</h1><p>No se han podido consultar las solicitudes y los pedidos. Inténtalo más tarde.</p></div>;
export default async function Orders({ searchParams }: { searchParams: Promise<{ before?: string }> }) {
  let admin;
  try { admin = await getAdmin((await cookies()).get(ADMIN_COOKIE)?.value); } catch { return unavailable; }
  if (!admin) redirect('/admin/login');
  const before = (await searchParams).before;
  let orders;
  let consultations;
  try {
    const db = await database();
    [orders, consultations] = await Promise.all([
      db.order.findMany({
        take: 26, orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        ...(before && /^[a-f0-9-]{36}$/.test(before) ? { cursor: { id: before }, skip: 1 } : {}),
        select: { id: true, customerName: true, customerFirstName: true, customerLastName: true,
          customerEmail: true, customerPhone: true,
          shippingAddress: true, city: true, postalCode: true, province: true, countryCode: true,
          subtotalCents: true, shippingCents: true, totalCents: true, status: true, paymentStatus: true,
          paymentMethod: true, policyVersion: true, createdAt: true, updatedAt: true,
          items: { select: { id: true, productNameSnapshot: true, variantSnapshot: true, quantity: true, unitPriceCents: true, lineTotalCents: true } },
          notifications: { select: { id: true, notificationType: true, deliveryStatus: true, retryCount: true, lastErrorCategory: true } },
          statusEvents: { orderBy: { createdAt: 'desc' as const }, select: { id: true, from: true, to: true, createdAt: true } },
        },
      }),
      db.consultationRequest.findMany({
        take: 25,
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        select: {
          id: true, reference: true, name: true, email: true, phone: true, status: true, createdAt: true,
          notifications: { select: { id: true, notificationType: true, deliveryStatus: true, retryCount: true, lastErrorCategory: true } },
        },
      }),
    ]);
  } catch { return unavailable; }
  return <div className="wrap checkout-page admin-page"><div className="page-intro"><h1>Administración</h1><p>Acceso autorizado · Solicitudes generales y pedidos de parafarmacia</p><AdminLogout/></div>
    <nav className="admin-section-nav" aria-label="Secciones de administración"><a href="#consultas">Solicitudes de consulta</a><a href="#pedidos">Pedidos</a></nav>
    <section id="consultas" className="admin-section" aria-labelledby="consultations-heading">
      <div className="admin-section-heading"><div><span className="kicker dark">CONTACTO GENERAL</span><h2 id="consultations-heading">Solicitudes de consulta</h2></div><p>La coordinación de una cita es manual. Una solicitud no constituye una compra, una prescripción ni una cita confirmada.</p></div>
      {!consultations.length && <p>No hay solicitudes de consulta.</p>}
      {consultations.map(consultation => <article className="checkout-form admin-order admin-consultation" key={consultation.id}>
        <h3>{consultation.reference}</h3>
        <p>{consultation.createdAt.toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })} · <strong>{consultationStatusLabels[consultation.status]}</strong></p>
        <details><summary>Datos de contacto</summary><p>{consultation.name}<br/>{consultation.email}{consultation.phone && <><br/>{consultation.phone}</>}</p></details>
        <h4>Notificaciones</h4><ul>{consultation.notifications.map(n => <li key={n.id}>{n.notificationType === 'OWNER_CONTACT' ? 'Administración' : 'Visitante'}: {n.deliveryStatus} · {n.retryCount}/3 intentos{n.lastErrorCategory && ` · ${n.lastErrorCategory}`}</li>)}</ul>
        <ConsultationActions id={consultation.id} status={consultation.status}/>
      </article>)}
    </section>
    <section id="pedidos" className="admin-section" aria-labelledby="orders-heading">
    <div className="admin-section-heading"><div><span className="kicker dark">PARAFARMACIA</span><h2 id="orders-heading">Pedidos</h2></div><p>El pago permanece pendiente y se realiza contra reembolso.</p></div>
    {!orders.length && <p>No hay pedidos en esta página.</p>}
    <div className="admin-orders-list">{orders.slice(0, 25).map(order => {
      const isTest = order.policyVersion === 'controlled-test-order-v1';
      const missing = 'No disponible';
      const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);
      const shipping = order.shippingCents === 0 ? `GRATIS · ${moneyFromCents(0)}` : moneyFromCents(order.shippingCents);
      const payment = order.paymentMethod === 'CASH_ON_DELIVERY' ? 'Contra reembolso' : missing;
      const fullAddress = `${order.shippingAddress}\n${order.postalCode} ${order.city}\n${order.province}`;
      return <details className="admin-order" key={order.id}>
        <summary className="admin-order-summary">
          <span className="admin-order-id"><strong>{order.id}</strong>{isTest && <em>PRUEBA</em>}</span>
          <span><small>Cliente</small><b>{order.customerName}</b></span>
          <span><small>Contacto</small><b>{order.customerEmail}</b><b>{order.customerPhone}</b></span>
          <span><small>Fecha</small><b>{order.createdAt.toLocaleDateString('es-ES', { timeZone: 'Europe/Madrid' })}</b></span>
          <span><small>Artículos</small><b>{itemCount}</b></span>
          <span><small>Total</small><b>{moneyFromCents(order.totalCents)}</b></span>
          <span><small>Pago</small><b>{payment}</b></span>
          <span className={`admin-status admin-status-${order.status.toLowerCase()}`}>{statusLabels[order.status]}</span>
        </summary>
        <div className="admin-order-body">
          <section className="admin-detail-card admin-order-overview"><span className="kicker dark">PEDIDO</span><dl className="admin-order-overview-grid">
            <div><dt>ID interno</dt><dd>{order.id}</dd></div>
            <div><dt>Fecha</dt><dd>{order.createdAt.toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })}</dd></div>
            <div><dt>Estado</dt><dd><span className={`admin-status admin-status-${order.status.toLowerCase()}`}>{statusLabels[order.status]}</span></dd></div>
            <div><dt>Método de pago</dt><dd>{payment}</dd></div>
            <div><dt>Total</dt><dd>{moneyFromCents(order.totalCents)}</dd></div>
          </dl></section>
          <div className="admin-order-detail-grid">
            <section className="admin-detail-card"><span className="kicker dark">CLIENTE</span><dl className="admin-data-list">
              <div><dt>Nombre</dt><dd>{order.customerFirstName || missing}</dd></div>
              <div><dt>Apellidos</dt><dd>{order.customerLastName || missing}</dd></div>
              <div><dt>Correo electrónico</dt><dd><a href={`mailto:${order.customerEmail}`}>{order.customerEmail}</a></dd></div>
              <div><dt>Teléfono</dt><dd><a href={`tel:${order.customerPhone.replace(/[^+\d]/g, '')}`}>{order.customerPhone}</a></dd></div>
            </dl><div className="admin-contact-actions"><a href={`mailto:${order.customerEmail}`}>Enviar correo</a><a href={`tel:${order.customerPhone.replace(/[^+\d]/g, '')}`}>Llamar</a><CopyOrderDetails label="Copiar cliente" value={`${order.customerName}\n${order.customerEmail}\n${order.customerPhone}`}/></div></section>
            <section className="admin-detail-card"><span className="kicker dark">DIRECCIÓN DE ENTREGA</span><dl className="admin-data-list">
              <div><dt>Dirección</dt><dd>{order.shippingAddress}</dd></div>
              <div><dt>Código postal</dt><dd>{order.postalCode}</dd></div>
              <div><dt>Ciudad</dt><dd>{order.city}</dd></div>
              <div><dt>Provincia</dt><dd>{order.province}</dd></div>
            </dl><div className="admin-contact-actions"><CopyOrderDetails label="Copiar dirección" value={fullAddress}/></div></section>
          </div>
          <section className="admin-detail-card admin-order-products"><span className="kicker dark">PRODUCTOS DEL PEDIDO</span>
            <div className="admin-items-table" role="table" aria-label={`Artículos del pedido ${order.id}`}>
              <div className="admin-items-head" role="row"><span>Producto</span><span>Precio unitario</span><span>Cantidad</span><span>Subtotal</span></div>
              {order.items.map(item => <div role="row" key={item.id}><span><strong>{item.productNameSnapshot}</strong><small>{item.variantSnapshot}</small></span><span>{moneyFromCents(item.unitPriceCents)}</span><span>{item.quantity}</span><span>{moneyFromCents(item.lineTotalCents)}</span></div>)}
            </div>
            <dl className="admin-order-totals"><div><dt>Subtotal de productos</dt><dd>{moneyFromCents(order.subtotalCents)}</dd></div><div><dt>Envío</dt><dd className={order.shippingCents === 0 ? 'free-shipping' : undefined}>{shipping}</dd></div><div><dt>Total del pedido</dt><dd>{moneyFromCents(order.totalCents)}</dd></div></dl>
            <div className="admin-payment-card"><span>PAGO</span><strong>Pago contra reembolso</strong><p>El cliente paga el pedido al recibirlo.</p></div>
          </section>
          <section className="admin-detail-card admin-order-status"><span className="kicker dark">ESTADO DEL PEDIDO</span><div className="admin-current-status"><span className={`admin-status admin-status-${order.status.toLowerCase()}`}>{statusLabels[order.status]}</span><p>Actualizado: {order.updatedAt.toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })}</p></div>
            {order.statusEvents.length > 0 && <ul className="admin-status-history">{order.statusEvents.map(item => <li key={item.id}>{statusLabels[item.from]} → {statusLabels[item.to]} · {item.createdAt.toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })}</li>)}</ul>}
            <OrderActions id={order.id} status={order.status}/>
            <h3>Notificaciones</h3><ul>{order.notifications.map(n => <li key={n.id}>{n.notificationType === 'OWNER_ORDER' ? 'Administración' : 'Cliente'}: {n.deliveryStatus} · {n.retryCount}/3 intentos{n.lastErrorCategory && ` · ${n.lastErrorCategory}`}</li>)}</ul>
          </section>
        </div>
      </details>;
    })}</div>
    <nav className="admin-actions" aria-label="Páginas de pedidos"><Link href="/admin/orders">Más recientes</Link>{orders.length > 25 && <Link href={`/admin/orders?before=${orders[24].id}`}>Pedidos anteriores</Link>}</nav>
    </section>
  </div>;
}
