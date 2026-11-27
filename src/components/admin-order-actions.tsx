'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { transitions, statusLabels, type ManagedStatus } from '@/lib/commerce/validation';

export function OrderActions({ id, status }: { id: string; status: ManagedStatus }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function change(to: ManagedStatus) {
    if (busy || !window.confirm(`¿Cambiar el pedido a «${statusLabels[to]}»?`)) return;
    setBusy(true); setMessage('');
    try {
      const response = await fetch(`/api/admin/orders/${id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ from: status, to }) });
      if (response.status === 401) { router.replace('/admin/login'); return; }
      if (!response.ok) { setMessage('No se pudo cambiar el estado. Actualiza la página y comprueba el estado actual.'); return; }
      router.refresh();
    } catch { setMessage('No se ha confirmado el cambio. Actualiza la página antes de reintentar.'); }
    finally { setBusy(false); }
  }
  return <div className="admin-actions">{transitions[status].map(to => <button className="button button-outline" key={to} disabled={busy} onClick={() => change(to)}>{statusLabels[to]}</button>)}{message && <p role="alert">{message}</p>}</div>;
}
export function AdminLogout() {
  const router = useRouter(); const [error, setError] = useState('');
  return <><button className="button button-outline" onClick={async () => {
    try { const r = await fetch('/api/admin/logout', { method: 'POST' }); if (!r.ok) throw new Error(); router.replace('/admin/login'); router.refresh(); }
    catch { setError('No se pudo cerrar la sesión. Reinténtalo.'); }
  }}>Cerrar sesión</button>{error && <p role="alert">{error}</p>}</>;
}

export function CopyOrderDetails({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }
  return <button type="button" className="admin-copy-action" onClick={copy}>{copied ? 'Copiado' : label}</button>;
}
