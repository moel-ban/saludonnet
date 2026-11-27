import 'server-only';
type Event = 'CHECKOUT_RECEIVED' | 'VALIDATION_FAILED' | 'ORDER_CREATED' | 'ORDER_CREATE_FAILED' | 'EMAIL_QUEUED' | 'EMAIL_SENT' | 'EMAIL_FAILED' | 'CHECKOUT_SUCCESS' | 'ADMIN_STATUS_CHANGED' | 'ADMIN_CONSULTATION_STATUS_CHANGED';
export function event(name: Event, data: { requestId?: string; orderId?: string; notificationId?: string; category?: string } = {}) {
  // Never pass raw exceptions, request bodies, addresses, email addresses, or secrets.
  console.info(JSON.stringify({ event: name, timestamp: new Date().toISOString(), ...data }));
}
