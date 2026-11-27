'use client';
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function Login() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true); setError('');
    try {
      const response = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(data)) });
      if (!response.ok) { setError(response.status === 429 ? 'Demasiados intentos. Espera diez minutos.' : 'No se ha podido iniciar sesión. Comprueba tus credenciales o inténtalo más tarde.'); return; }
      router.replace('/admin/orders'); router.refresh();
    } catch { setError('Servicio no disponible. Inténtalo más tarde.'); }
    finally { setBusy(false); }
  }
  return <div className="wrap checkout-page admin-page"><div className="page-intro"><h1>Acceso de administración</h1></div><form className="checkout-form admin-login" onSubmit={submit}>
    <div className="field"><label htmlFor="email">Correo</label><input id="email" name="email" type="email" required maxLength={254} autoComplete="username"/></div>
    <div className="field"><label htmlFor="password">Contraseña</label><input id="password" name="password" type="password" required maxLength={128} autoComplete="current-password"/></div>
    {error && <p role="alert">{error}</p>}<button className="button button-green" disabled={busy}>{busy ? 'Verificando…' : 'Acceder'}</button>
  </form></div>;
}
