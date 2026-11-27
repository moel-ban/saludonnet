'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  consultationStatusLabels,
  consultationTransitions,
  type ManagedConsultationStatus,
} from '@/lib/consultation-validation';

export function ConsultationActions({ id, status }: { id: string; status: ManagedConsultationStatus }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function change(to: ManagedConsultationStatus) {
    if (busy || !window.confirm(`¿Cambiar la solicitud a «${consultationStatusLabels[to]}»?`)) return;
    setBusy(true);
    setMessage('');
    try {
      const response = await fetch(`/api/admin/consultations/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: status, to }),
      });
      if (response.status === 401) {
        router.replace('/admin/login');
        return;
      }
      if (!response.ok) {
        setMessage('No se pudo cambiar el estado. Actualiza la página y comprueba el estado actual.');
        return;
      }
      router.refresh();
    } catch {
      setMessage('No se ha confirmado el cambio. Actualiza la página antes de reintentar.');
    } finally {
      setBusy(false);
    }
  }

  return <div className="admin-actions">
    {consultationTransitions[status].map(to => <button className="button button-outline" type="button" key={to} disabled={busy} onClick={() => change(to)}>{consultationStatusLabels[to]}</button>)}
    {message && <p role="alert">{message}</p>}
  </div>;
}
