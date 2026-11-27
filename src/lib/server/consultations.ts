import 'server-only';
import { randomUUID } from 'node:crypto';
import { canTransitionConsultation, consultationSchema, type ManagedConsultationStatus } from '@/lib/consultation-validation';
import { database } from './db';
import { appOrigin, environment, serverSecret } from './config';
import { event } from './events';
import { privateHash, RequestError, tokenHash } from './security';

export function consultationsConfigured() {
  try {
    if (process.env.CONSULTATION_REQUESTS_ENABLED !== 'true' || !process.env.DATABASE_URL
      || !process.env.CONSULTATION_PRIVACY_VERSION?.trim()) return false;
    environment(); appOrigin(); serverSecret();
    return true;
  } catch { return false; }
}

export async function consultationsOperational() {
  if (!consultationsConfigured()) return false;
  try {
    const db = await database();
    // These lightweight reads verify the environment binding and every table
    // needed by intake, notification state and the administrator audit trail.
    await Promise.all([
      db.consultationRequest.findFirst({ select: { id: true, status: true, updatedAt: true } }),
      db.consultationEmailOutbox.findFirst({ select: { id: true, deliveryStatus: true } }),
      db.consultationStatusEvent.findFirst({ select: { id: true } }),
    ]);
    return true;
  } catch { return false; }
}

export async function createConsultation(raw: unknown, sessionToken: string) {
  if (!consultationsConfigured()) throw new RequestError('CONSULTATIONS_UNAVAILABLE', 503);
  if (!/^[a-f0-9]{64}$/.test(sessionToken)) throw new RequestError('SESSION_REQUIRED', 403);
  const parsed = consultationSchema.safeParse(raw);
  if (!parsed.success) throw new RequestError('INVALID_CONSULTATION');
  const input = parsed.data;
  const contact = { name: input.name, email: input.email, phone: input.phone || null };
  const requestHash = privateHash(JSON.stringify(contact));
  const sessionTokenHash = tokenHash(sessionToken);
  const db = await database();
  const existing = await db.consultationRequest.findUnique({ where: { idempotencyKey: input.idempotencyKey } });
  const reuse = (saved: NonNullable<typeof existing>) => {
    if (saved.sessionTokenHash !== sessionTokenHash || saved.requestHash !== requestHash) throw new RequestError('IDEMPOTENCY_CONFLICT', 409);
    return { id: saved.id, reference: saved.reference, created: false };
  };
  if (existing) return reuse(existing);
  try {
    // Nested create is atomic: neither an orphan job nor a request without its
    // notification jobs can commit. SMTP is only attempted after this returns.
    const saved = await db.consultationRequest.create({ data: {
      ...contact, reference: `CON-${randomUUID().replaceAll('-', '').toUpperCase()}`,
      idempotencyKey: input.idempotencyKey, requestHash, sessionTokenHash,
      privacyVersion: process.env.CONSULTATION_PRIVACY_VERSION!.trim(),
      notifications: { create: [{ notificationType: 'OWNER_CONTACT' }, { notificationType: 'CONTACT_RECEIPT' }] },
    } });
    return { id: saved.id, reference: saved.reference, created: true };
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
      const raced = await db.consultationRequest.findUnique({ where: { idempotencyKey: input.idempotencyKey } });
      if (raced) return reuse(raced);
    }
    throw error;
  }
}

// Authorization is intentionally rechecked in the transaction so this cannot
// be bypassed by calling the data layer outside the HTTP route.
export async function changeConsultationStatus(
  id: string,
  from: ManagedConsultationStatus,
  to: ManagedConsultationStatus,
  actorId: string,
) {
  if (!canTransitionConsultation(from, to)) throw new RequestError('INVALID_TRANSITION', 409);
  const db = await database();
  await db.$transaction(async tx => {
    const actor = await tx.adminUser.findFirst({ where: { id: actorId, active: true, role: 'ADMIN' } });
    if (!actor) throw new RequestError('FORBIDDEN', 403);
    const updated = await tx.consultationRequest.updateMany({ where: { id, status: from }, data: { status: to } });
    if (updated.count !== 1) throw new RequestError('STATUS_CONFLICT', 409);
    await tx.consultationStatusEvent.create({ data: { consultationId: id, actorId, from, to } });
  });
  event('ADMIN_CONSULTATION_STATUS_CHANGED', { requestId: id });
}
