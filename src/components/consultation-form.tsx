'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';

export function ConsultationForm() {
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const submission = useRef<{ key: string; payload: string } | null>(null);
  const submitting = useRef(false);

  useEffect(() => {
    let active = true;
    fetch('/api/consultations', { cache: 'no-store' }).then(async response => {
      const data = await response.json();
      if (!active) return;
      if (!response.ok || data.enabled !== true) throw new Error();
      setReady(true);
    }).catch(() => { if (active) setError('El formulario no está disponible temporalmente. No se ha enviado ninguna solicitud.'); });
    return () => { active = false; };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || submitting.current) return;
    const data = new FormData(event.currentTarget);
    const contact = {
      name: String(data.get('name') || '').trim(), email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(), acceptPrivacy: data.get('acceptPrivacy') === 'on',
      website: String(data.get('website') || ''),
    };
    const payload = JSON.stringify(contact);
    // Retain the same key after a network failure; do not persist contact data
    // in localStorage, URLs, analytics or the commercial cart.
    if (submission.current?.payload !== payload) submission.current = { key: crypto.randomUUID(), payload };
    submitting.current = true; setBusy(true); setError('');
    try {
      const response = await fetch('/api/consultations', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contact, idempotencyKey: submission.current.key }),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true || typeof result.reference !== 'string') {
        setError(response.status === 429 ? 'Demasiados intentos. Espera diez minutos antes de reintentar.'
          : response.status === 400 ? 'Revisa el nombre, el correo, el teléfono y el consentimiento.'
          : 'No se ha podido confirmar la recepción. Conserva los datos y reintenta; si la sesión ha caducado, recarga la página.');
        return;
      }
      setReference(result.reference);
    } catch { setError('No se ha podido confirmar la recepción. Puedes reintentar el envío sin cambiar los datos.'); }
    finally { submitting.current = false; setBusy(false); }
  }

  if (reference) return <div className="preview-eligibility-note" role="status"><strong>Solicitud recibida correctamente.</strong><p>Nuestro equipo revisará tu solicitud general de información y se pondrá en contacto contigo cuando el canal esté disponible.</p><p>Referencia: {reference}</p><p>La confirmación por correo se enviará cuando el servicio de correo esté disponible. No se ha realizado una compra, una consulta médica ni programado una cita.</p></div>;

  return <form className="checkout-form" onSubmit={submit} aria-label="Solicitud general de información">
    <div className="field"><label htmlFor="consultation-name">Nombre</label><input id="consultation-name" name="name" autoComplete="name" required maxLength={180}/></div>
    <div className="field"><label htmlFor="consultation-email">Correo electrónico</label><input id="consultation-email" name="email" type="email" autoComplete="email" required maxLength={254}/></div>
    <div className="field"><label htmlFor="consultation-phone">Teléfono de contacto (opcional)</label><input id="consultation-phone" name="phone" type="tel" autoComplete="tel" maxLength={20}/></div>
    <div hidden aria-hidden="true"><label htmlFor="consultation-website">Sitio web</label><input id="consultation-website" name="website" tabIndex={-1} autoComplete="off"/></div>
    <label><input name="acceptPrivacy" type="checkbox" required/> He leído y acepto la <Link href="/privacy">política de privacidad</Link> para gestionar mi solicitud de información.</label>
    <p>No incluyas datos de salud en estos campos. Este formulario solo recoge tus datos de contacto.</p>
    {error && <p role="alert">{error}</p>}
    <button className="button button-green" type="submit" disabled={!ready || busy}>{busy ? 'Enviando…' : 'Solicitar información'}</button>
  </form>;
}
