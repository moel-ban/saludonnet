import { z } from 'zod';

export const consultationSchema = z.object({
  idempotencyKey: z.uuid(),
  name: z.string().trim().min(1).max(180).regex(/^[\p{L}\p{M} .’'\-]+$/u),
  email: z.email().max(254).transform(value => value.toLowerCase()),
  phone: z.union([
    z.literal(''),
    z.string().trim().regex(/^\+?[0-9 ()-]{9,20}$/).refine(value => value.replace(/\D/g, '').length >= 9),
  ]).optional(),
  acceptPrivacy: z.literal(true),
  website: z.literal(''),
}).strict();

export const consultationStatuses = ['NEW', 'CONTACTED', 'APPOINTMENT_PENDING', 'APPOINTMENT_SCHEDULED', 'CLOSED'] as const;
export type ManagedConsultationStatus = (typeof consultationStatuses)[number];

export const consultationTransitions: Record<ManagedConsultationStatus, readonly ManagedConsultationStatus[]> = {
  NEW: ['CONTACTED', 'CLOSED'],
  CONTACTED: ['APPOINTMENT_PENDING', 'CLOSED'],
  APPOINTMENT_PENDING: ['CONTACTED', 'APPOINTMENT_SCHEDULED', 'CLOSED'],
  APPOINTMENT_SCHEDULED: ['APPOINTMENT_PENDING', 'CLOSED'],
  CLOSED: [],
};

export const consultationStatusLabels: Record<ManagedConsultationStatus, string> = {
  NEW: 'Nueva',
  CONTACTED: 'Contactada',
  APPOINTMENT_PENDING: 'Cita pendiente',
  APPOINTMENT_SCHEDULED: 'Cita programada',
  CLOSED: 'Cerrada',
};

export function canTransitionConsultation(from: ManagedConsultationStatus, to: ManagedConsultationStatus) {
  return consultationTransitions[from].includes(to);
}
