'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LockKeyhole } from 'lucide-react';
import { useCart } from '@/components/cart-provider';
import { CheckoutSteps } from '@/components/checkout-steps';
import { ProductImage } from '@/components/product-image';
import { customerSchema, type CheckoutInput } from '@/lib/commerce/validation';
import { SHIPPING_CENTS } from '@/lib/commerce/catalog';
import { moneyFromCents } from '@/lib/store';

type CheckoutField = {
  name: Exclude<keyof CheckoutInput['customer'], 'countryCode'>;
  label: string;
  autoComplete: string;
  type: 'text' | 'email' | 'tel';
  error: string;
  help?: string;
  placeholder?: string;
  layout?: 'full' | 'third';
};
const fields: readonly CheckoutField[] = [
  { name: 'firstName', label: 'Nombre', autoComplete: 'given-name', type: 'text', error: 'Introduce tu nombre.' },
  { name: 'lastName', label: 'Apellidos', autoComplete: 'family-name', type: 'text', error: 'Introduce tus apellidos.' },
  { name: 'email', label: 'Correo electrónico', autoComplete: 'email', type: 'email', error: 'Introduce un correo electrónico válido.' },
  { name: 'phone', label: 'Teléfono', autoComplete: 'tel', type: 'tel', help: 'Para poder contactarte', error: 'Introduce un número de teléfono válido.' },
  { name: 'address', label: 'Dirección', autoComplete: 'street-address', type: 'text', placeholder: 'Calle, número, piso, puerta...', layout: 'full', error: 'Introduce tu dirección.' },
  { name: 'postalCode', label: 'Código postal', autoComplete: 'postal-code', type: 'text', layout: 'third', error: 'Introduce un código postal válido.' },
  { name: 'city', label: 'Ciudad', autoComplete: 'address-level2', type: 'text', layout: 'third', error: 'Introduce tu ciudad.' },
  { name: 'province', label: 'Provincia', autoComplete: 'address-level1', type: 'text', layout: 'third', error: 'Introduce tu provincia.' },
];
const fieldErrors = Object.fromEntries(fields.map(field => [field.name, field.error])) as Record<string, string>;
const KEY = 'saludonnet-pending-order-key';
const checkoutEndpoint = '/api/checkout';
const messages: Record<string, string> = {
  INVALID_CHECKOUT: 'Revisa los datos de entrega y la aceptación de las condiciones.',
  PRODUCT_UNAVAILABLE: 'Un producto o presentación ya no está disponible. Revisa tu cesta.',
  ORDER_LIMIT: 'La selección supera el límite permitido por pedido.',
  RATE_LIMITED: 'Se han recibido demasiados intentos. Espera unos minutos antes de volver a intentarlo.',
  IDEMPOTENCY_CONFLICT: 'Esta solicitud ya está asociada a otros datos. No se ha creado un segundo pedido. Conserva la cesta y contacta con nosotros.',
  SESSION_REQUIRED: 'Recarga la página para iniciar una sesión de checkout.',
  ORDERING_UNAVAILABLE: 'La recepción de pedidos no está disponible en este momento.',
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalCents, clear, hydrated } = useCart();
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [delivery, setDelivery] = useState<CheckoutInput['customer'] | null>(null);
  const [step, setStep] = useState<2 | 3>(2);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [website, setWebsite] = useState('');
  const sending = useRef(false);
  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function loadCheckoutAvailability() {
      try {
        const response = await fetch(checkoutEndpoint, { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error(`Checkout availability failed with status ${response.status}`);
        const data: unknown = await response.json();
        if (active && !controller.signal.aborted) {
          setEnabled(Boolean(data && typeof data === 'object' && 'enabled' in data && data.enabled === true));
        }
      } catch (error) {
        if (!active || controller.signal.aborted) return;
        if (error instanceof DOMException && error.name === 'AbortError') {
          setEnabled(false);
          return;
        }
        setEnabled(false);
      }
    }

    void loadCheckoutAvailability();
    return () => {
      active = false;
      controller.abort();
    };
  }, []);
  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const parsed = customerSchema.safeParse({ ...Object.fromEntries(new FormData(form)), countryCode: 'ES' });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const name = String(issue.path[0]);
        nextErrors[name] = fieldErrors[name] || 'Revisa este campo y utiliza un valor válido.';
      }
      setErrors(nextErrors);
      form.querySelector<HTMLInputElement>('[name="' + Object.keys(nextErrors)[0] + '"]')?.focus();
      return;
    }
    setErrors({}); setDelivery(parsed.data); setStep(3); setMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  async function submit() {
    if (sending.current || !delivery || !items.length || !enabled) return;
    if (!accepted) { setMessage('Acepta las condiciones y confirma que has leído la información de privacidad.'); return; }
    sending.current = true; setBusy(true); setMessage('');
    try {
      let idempotencyKey = sessionStorage.getItem(KEY);
      if (!idempotencyKey) { idempotencyKey = crypto.randomUUID(); sessionStorage.setItem(KEY, idempotencyKey); }
      const response = await fetch(checkoutEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
        idempotencyKey, customer: delivery, items: items.map(i => ({ productId: i.product.id, variantId: i.variant.id, quantity: i.quantity })), acceptTerms: accepted, website,
      }) });
      const result = await response.json();
      if (!response.ok || result.ok !== true || typeof result.orderId !== 'string') {
        setMessage(messages[result.code] || 'No hemos podido confirmar el registro. Tu cesta se conserva. Reintenta con los mismos datos para comprobar la solicitud sin duplicarla.');
        return;
      }
      clear(); sessionStorage.removeItem(KEY);
      router.push('/order-confirmation?id=' + encodeURIComponent(result.orderId));
    } catch {
      setMessage('No hemos podido confirmar el registro. Tu cesta se conserva. Reintenta con los mismos datos; la solicitud se comprobará sin duplicarla.');
    } finally { sending.current = false; setBusy(false); }
  }
  if (!hydrated || enabled === null) return <div className="wrap checkout-page"><h1>Cargando el checkout</h1></div>;
  if (!enabled) return <div className="wrap checkout-page"><div className="page-intro"><span className="kicker dark">CHECKOUT</span><h1>Pedidos temporalmente no disponibles</h1><p>No se ha enviado ningún pedido ni se ha procesado un pago. Tu cesta se conserva.</p><Link href="/carrito" className="button button-green">Volver a la cesta</Link></div></div>;
  if (!items.length) return <div className="wrap checkout-page"><h1>Tu cesta está vacía</h1><Link href="/shop" className="button button-green">Volver al catálogo</Link></div>;
  return <div className="wrap checkout-page">
    <div className="page-intro"><span className="kicker dark">FINALIZAR PEDIDO</span><h1>{step === 2 ? 'Datos de entrega' : 'Revisa tu pedido'}</h1><p>Pago contra reembolso. Paga tu pedido al recibirlo.</p></div>
    <CheckoutSteps current={step}/>
    <div className="checkout-layout">
      {step === 2 ? <form className="checkout-form checkout-customer-form" onSubmit={review} noValidate>
        <div className="checkout-form-heading"><span className="kicker dark">INFORMACIÓN DEL CLIENTE</span><h2>Datos personales y de entrega</h2><p>Todos los campos son obligatorios. Utilizaremos estos datos únicamente para gestionar el pedido y la entrega.</p></div>
        <div className="checkout-fields">{fields.map(field => {
          const describedBy = [field.help ? field.name + '-help' : '', errors[field.name] ? field.name + '-error' : ''].filter(Boolean).join(' ') || undefined;
          return <div className={`field checkout-field-${field.layout || 'half'}`} key={field.name}>
            <label htmlFor={field.name}>{field.label}</label>
            <input id={field.name} name={field.name} type={field.type} autoComplete={field.autoComplete}
              inputMode={field.name === 'postalCode' ? 'numeric' : field.name === 'phone' ? 'tel' : undefined}
              placeholder={field.placeholder} required maxLength={field.name === 'postalCode' ? 5 : field.name === 'address' ? 200 : field.name === 'email' ? 254 : 100}
              defaultValue={delivery?.[field.name]} aria-invalid={Boolean(errors[field.name])} aria-describedby={describedBy}/>
            {field.help && <p className="field-help" id={field.name + '-help'}>{field.help}</p>}
            {errors[field.name] && <p className="field-error" id={field.name + '-error'}>{errors[field.name]}</p>}
          </div>;
        })}</div>
        <p>Entrega en España. No incluyas datos médicos ni datos bancarios.</p>
        {Object.keys(errors).length > 0 && <p className="form-error-summary" role="alert">Revisa los campos indicados antes de continuar.</p>}
        <div className="checkout-form-actions"><Link href="/carrito" className="button button-outline">Atrás</Link><button className="button button-green" type="submit">Continuar</button></div>
      </form> : delivery && <section className="checkout-form checkout-review">
        <button className="checkout-back-link checkout-back-button" onClick={() => setStep(2)} disabled={busy}>Editar datos</button>
        <h2>Datos de entrega</h2><dl className="checkout-review-details">
          <div><dt>Nombre</dt><dd>{delivery.firstName} {delivery.lastName}</dd></div><div><dt>Contacto</dt><dd>{delivery.email}<br/>{delivery.phone}</dd></div>
          <div><dt>Dirección</dt><dd>{delivery.address}<br/>{delivery.postalCode} {delivery.city}, {delivery.province}</dd></div>
        </dl>
        <div className="checkout-honeypot" aria-hidden="true"><label htmlFor="website">Sitio web</label><input id="website" value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off"/></div>
        <label className="checkout-acknowledgement"><input type="checkbox" checked={accepted} onChange={e => setAccepted(e.target.checked)} disabled={busy}/><span>Acepto las <Link href="/terms">condiciones de compra</Link> y he leído la <Link href="/privacy">información de privacidad</Link>.</span></label>
        <p>Al confirmar, registraremos tus datos y la selección para gestionar el pedido.</p>
        {message && <p className="form-error-summary" role="alert">{message}</p>}
        <button className="button button-green wide" onClick={submit} disabled={busy} aria-busy={busy}>{busy ? 'Registrando pedido…' : 'Confirmar pedido'}</button>
        <p className="checkout-security"><LockKeyhole aria-hidden/> El importe se abonará contra reembolso. No se realiza ningún cobro online.</p>
      </section>}
      <aside className="order-summary checkout-order-summary"><span className="kicker dark">RESUMEN DEL PEDIDO</span><h2>Tu selección</h2>
        <div className="checkout-summary-products">{items.map(i => <div key={i.lineId} className="checkout-summary-product">
          <div className="checkout-summary-thumb"><ProductImage src={i.product.primaryImage} alt={`Producto ${i.product.displayName}`} sizes="72px"/></div>
          <div><strong>{i.product.displayName}</strong><small>{i.variant.label}</small><span>{i.quantity} × {moneyFromCents(i.variant.priceCents)}{(i.variant.unitsPerPack ?? 1) > 1 ? ` · ${i.quantity} ${i.quantity === 1 ? 'pack' : 'packs'}` : ''}</span></div>
          <b>{moneyFromCents(i.variant.priceCents * i.quantity)}</b>
        </div>)}</div>
        <div className="summary-line"><span>Subtotal</span><strong>{moneyFromCents(subtotalCents)}</strong></div><div className="summary-line"><span>Envío</span><strong className="free-shipping">GRATIS · {moneyFromCents(SHIPPING_CENTS)}</strong></div><div className="summary-line summary-total"><span>Total a pagar</span><strong>{moneyFromCents(subtotalCents + SHIPPING_CENTS)}</strong></div>
        <div className="checkout-payment-summary"><span>Método de pago</span><strong>Pago contra reembolso</strong></div><p>Paga tu pedido al recibirlo.</p>
      </aside>
    </div>
  </div>;
}
