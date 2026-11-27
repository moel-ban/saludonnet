import { z } from 'zod';
import { MAX_ITEMS, MAX_QUANTITY } from './catalog';

const text = (min: number, max: number) => z.string().trim().min(min).max(max).regex(/^[^\u0000-\u001f\u007f]*$/);
export const customerSchema = z.object({
  firstName: text(1, 80), lastName: text(1, 100),
  email: z.email().max(254).transform(v => v.toLowerCase()),
  phone: z.string().trim().regex(/^\+?[0-9 ()-]{9,20}$/).refine(v => v.replace(/\D/g, '').length >= 9),
  address: text(5, 200), postalCode: z.string().regex(/^(0[1-9]|[1-4][0-9]|5[0-2])\d{3}$/),
  city: text(1, 100), province: text(1, 100), countryCode: z.literal('ES'),
}).strict();
export const checkoutSchema = z.object({
  idempotencyKey: z.uuid(), customer: customerSchema,
  items: z.array(z.object({ productId: text(1, 100), variantId: text(1, 100), quantity: z.number().int().min(1).max(MAX_QUANTITY) }).strict()).min(1).max(MAX_ITEMS),
  acceptTerms: z.literal(true), website: z.literal(''),
}).strict();
export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const transitions = {
  NEW: ['CONFIRMED', 'CANCELLED'], CONFIRMED: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['COMPLETED'], COMPLETED: [], CANCELLED: [],
} as const;
export type ManagedStatus = keyof typeof transitions;
export function canTransition(from: ManagedStatus, to: ManagedStatus) {
  return (transitions[from] as readonly string[]).includes(to);
}
export const statusLabels: Record<ManagedStatus, string> = {
  NEW: 'Nuevo', CONFIRMED: 'Confirmado', SHIPPED: 'Enviado', COMPLETED: 'Completado', CANCELLED: 'Cancelado',
};
