import 'server-only';
import nodemailer from 'nodemailer';
import { database } from './db';
import { appOrigin, environment, smtpTransportSettings } from './config';
import { event } from './events';
import type { NotificationType, Order, OrderItem } from '@/generated/prisma/client';

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}
export function receipt(order: Order & { items: OrderItem[] }, owner: boolean) {
  const money = (n: number) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n / 100);
  const date = new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Madrid' }).format(order.createdAt);
  const isTest = order.policyVersion === 'controlled-test-order-v1';
  const firstName = order.customerFirstName || 'No disponible';
  const lastName = order.customerLastName || 'No disponible';
  const status = ({ NEW: 'Nuevo', CONFIRMED: 'Confirmado', SHIPPED: 'Enviado', COMPLETED: 'Completado', CANCELLED: 'Cancelado' } as const)[order.status];
  const payment = order.paymentMethod === 'CASH_ON_DELIVERY' ? 'Pago contra reembolso' : 'No disponible';
  const shipping = order.shippingCents === 0 ? `GRATIS — ${money(0)}` : money(order.shippingCents);
  const itemLines = order.items.map(item => `${item.productNameSnapshot} (${item.variantSnapshot})\n  ${item.quantity} × ${money(item.unitPriceCents)} = ${money(item.lineTotalCents)}`);
  const subject = owner
    ? `${isTest ? '[PRUEBA] ' : ''}Nuevo pedido — saludonnet`
    : `${isTest ? '[PRUEBA] ' : ''}Confirmación de pedido — saludonnet`;
  const text = [
    'saludonnet', 'Nuevo pedido recibido', '',
    ...(owner ? [`ID interno: ${order.id}`] : []), `Fecha: ${date}`, `Estado: ${status}`, ...(isTest ? ['Tipo: Pedido de prueba'] : []), '',
    'DATOS DEL CLIENTE', `Nombre: ${firstName}`, `Apellidos: ${lastName}`, `Correo electrónico: ${order.customerEmail}`, `Teléfono: ${order.customerPhone}`, '',
    'DIRECCIÓN DE ENTREGA', `Dirección: ${order.shippingAddress}`, `Código postal: ${order.postalCode}`, `Ciudad: ${order.city}`, `Provincia: ${order.province}`, '',
    'PRODUCTOS DEL PEDIDO', ...itemLines, '',
    'RESUMEN', `Subtotal: ${money(order.subtotalCents)}`, `Envío: ${shipping}`, `Total: ${money(order.totalCents)}`, '',
    'PAGO', payment, 'Paga tu pedido al recibirlo.', '',
    ...(owner ? ['INFORMACIÓN ADMINISTRATIVA', `ID interno: ${order.id}`, `Estado: ${status}`, `Fecha de registro: ${date}`, ''] : []),
    owner ? 'Gestiona este pedido desde el panel protegido de administración.' : 'Nuestro equipo ha recibido tu pedido y se pondrá en contacto contigo para confirmarlo.',
  ].join('\n');
  const e = (value: string) => escapeHtml(value);
  const detailRow = (label: string, value: string) => `<tr><td style="padding:7px 16px 7px 0;color:#69756f;font-size:13px;vertical-align:top">${e(label)}</td><td style="padding:7px 0;color:#1d2b26;font-size:14px;font-weight:600;vertical-align:top;overflow-wrap:anywhere">${e(value)}</td></tr>`;
  const section = (title: string, body: string) => `<tr><td style="padding:26px 30px 6px"><div style="padding-bottom:9px;border-bottom:1px solid #dfe5e1;color:#234c40;font-size:11px;font-weight:700;letter-spacing:1.3px">${e(title)}</div></td></tr><tr><td style="padding:10px 30px 2px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0">${body}</table></td></tr>`;
  const itemsHtml = order.items.map(item => `<tr><td style="padding:11px 12px 11px 0;border-bottom:1px solid #edf0ee"><strong style="display:block;color:#1d2b26;font-size:14px">${e(item.productNameSnapshot)}</strong><span style="color:#69756f;font-size:12px">${e(item.variantSnapshot)}</span></td><td style="padding:11px 8px;border-bottom:1px solid #edf0ee;color:#4d5a54;font-size:13px;text-align:center">${item.quantity} × ${e(money(item.unitPriceCents))}</td><td style="padding:11px 0;border-bottom:1px solid #edf0ee;color:#1d2b26;font-size:14px;font-weight:700;text-align:right">${e(money(item.lineTotalCents))}</td></tr>`).join('');
  const html = `<!doctype html><html lang="es"><body style="margin:0;background:#f3f1ec;color:#1d2b26;font-family:Arial,sans-serif"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3f1ec"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;background:#fff;border:1px solid #dfe5e1;border-radius:12px;overflow:hidden"><tr><td style="padding:30px;background:#183d34;color:#fff"><div style="font-family:Georgia,serif;font-size:26px">saludonnet</div><h1 style="margin:16px 0 6px;font-family:Georgia,serif;font-size:30px;font-weight:400">Nuevo pedido recibido</h1>${isTest ? '<div style="display:inline-block;margin-top:14px;padding:6px 9px;border:1px solid #b7d0c5;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:1px">PEDIDO DE PRUEBA</div>' : ''}</td></tr>
  ${section('PEDIDO', (owner ? detailRow('ID interno', order.id) : '') + detailRow('Fecha', date) + detailRow('Estado', status))}
  ${section('DATOS DEL CLIENTE', detailRow('Nombre', firstName) + detailRow('Apellidos', lastName) + detailRow('Correo electrónico', order.customerEmail) + detailRow('Teléfono', order.customerPhone))}
  ${section('DIRECCIÓN DE ENTREGA', detailRow('Dirección', order.shippingAddress) + detailRow('Código postal', order.postalCode) + detailRow('Ciudad', order.city) + detailRow('Provincia', order.province))}
  ${section('PRODUCTOS DEL PEDIDO', itemsHtml)}
  ${section('RESUMEN', `<tr><td style="padding:7px 16px 7px 0;color:#69756f;font-size:13px;text-align:right">Subtotal</td><td style="padding:7px 0;color:#1d2b26;font-weight:700;text-align:right">${e(money(order.subtotalCents))}</td></tr><tr><td style="padding:7px 16px 7px 0;color:#69756f;font-size:13px;text-align:right">Envío</td><td style="padding:7px 0;color:#21613e;font-weight:700;text-align:right">${e(shipping)}</td></tr><tr><td style="padding:13px 16px 10px 0;border-top:2px solid #234c40;color:#234c40;font-size:16px;font-weight:700;text-align:right">Total</td><td style="padding:13px 0 10px;border-top:2px solid #234c40;color:#234c40;font-size:20px;font-weight:700;text-align:right">${e(money(order.totalCents))}</td></tr>`)}
  ${section('PAGO', detailRow('Método de pago', payment) + detailRow('Cuándo se paga', 'Al recibir el pedido'))}
  ${owner ? section('INFORMACIÓN ADMINISTRATIVA', detailRow('ID interno', order.id) + detailRow('Estado', status) + detailRow('Fecha de registro', date)) : ''}
  <tr><td style="padding:26px 30px 32px;color:#69756f;font-size:12px;line-height:1.6">${e(owner ? 'Gestiona este pedido desde el panel protegido de administración.' : 'Nuestro equipo ha recibido tu pedido y se pondrá en contacto contigo para confirmarlo.')}</td></tr></table></td></tr></table></body></html>`;
  return { subject, text, html };
}

export function classifySmtpError(error: unknown): { category: string; retry: boolean; uncertain: boolean } {
  const e = error as { code?: string; command?: string; responseCode?: number };
  if (e?.responseCode && e.responseCode >= 400) return { category: 'SMTP_REJECTED', retry: e.responseCode < 500, uncertain: false };
  if (e?.code === 'EAUTH') return { category: 'SMTP_AUTH', retry: false, uncertain: false };
  if (['EDNS', 'ECONNECTION'].includes(e?.code || '') || (e?.code === 'ETIMEDOUT' && e.command === 'CONN')) return { category: 'SMTP_CONNECTION', retry: true, uncertain: false };
  return { category: 'DELIVERY_UNCERTAIN', retry: false, uncertain: true };
}

export function createMailTransport(settings: ReturnType<typeof smtpTransportSettings>) {
  return nodemailer.createTransport({
    host: settings.host, port: settings.port, secure: settings.port === 465, requireTLS: settings.port === 587,
    auth: { user: settings.user, pass: settings.pass }, tls: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    disableFileAccess: true, disableUrlAccess: true, logger: false, debug: false,
  });
}

export async function processOutbox(limit = 2, options: { runMaintenance?: boolean; orderId?: string; notificationType?: NotificationType } = {}) {
  if (process.env.EMAIL_DELIVERY_ENABLED !== 'true') return { processed: 0 };
  if (options.orderId && !/^[a-f0-9-]{36}$/.test(options.orderId)) throw new Error('INVALID_ORDER_ID');
  const settings = smtpTransportSettings();
  const env = environment();
  const sink = process.env.EMAIL_TEST_RECIPIENT;
  // Nonproduction cannot contact customer or owner addresses, even with copied credentials.
  if (env !== 'production' && (!sink || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sink))) throw new Error('TEST_RECIPIENT_REQUIRED');
  const db = await database();
  const stale = new Date(Date.now() - 300000);
  await db.emailOutbox.updateMany({ where: { deliveryStatus: 'PROCESSING', lockedAt: { lt: stale } }, data: { deliveryStatus: 'UNKNOWN', lastErrorCategory: 'WORKER_INTERRUPTED' } });
  const transport = createMailTransport(settings);
  let processed = 0;
  try {
    for (let n = 0; n < Math.min(limit, 5); n++) {
      const rows = await db.$queryRaw<Array<{ id: string }>>`
        UPDATE "EmailOutbox" SET "deliveryStatus" = 'PROCESSING', "lockedAt" = NOW(),
          "retryCount" = "retryCount" + 1, "updatedAt" = NOW()
        WHERE "id" = (SELECT "id" FROM "EmailOutbox"
          WHERE "deliveryStatus" IN ('PENDING', 'RETRY') AND "nextAttemptAt" <= NOW() AND "retryCount" < 3
            AND (${options.orderId ?? null}::uuid IS NULL OR "orderId" = ${options.orderId ?? null}::uuid)
            AND (${options.notificationType ?? null}::"NotificationType" IS NULL OR "notificationType" = ${options.notificationType ?? null}::"NotificationType")
          ORDER BY "createdAt" LIMIT 1 FOR UPDATE SKIP LOCKED) RETURNING "id"`;
      if (!rows.length) break;
      const job = await db.emailOutbox.findUniqueOrThrow({ where: { id: rows[0].id }, include: { order: { include: { items: true } } } });
      try {
        const result = await transport.sendMail({
          from: settings.from, to: env === 'production' ? job.recipient : sink,
          messageId: `<${job.id}@${new URL(appOrigin()).hostname}>`,
          ...receipt(job.order, job.notificationType === 'OWNER_ORDER'),
        });
        if (!result.accepted?.length) throw { responseCode: 550 };
      } catch (error) {
        const failure = classifySmtpError(error);
        await db.emailOutbox.update({ where: { id: job.id }, data: {
          deliveryStatus: failure.uncertain ? 'UNKNOWN' : failure.retry && job.retryCount < 3 ? 'RETRY' : 'FAILED',
          lastErrorCategory: failure.category, lockedAt: null,
          nextAttemptAt: new Date(Date.now() + 60000 * 2 ** job.retryCount),
        } });
        event('EMAIL_FAILED', { orderId: job.orderId, notificationId: job.id, category: failure.category });
        processed++; continue;
      }
      // If this DB write fails after SMTP acceptance, leave PROCESSING; recovery marks UNKNOWN, never resends.
      await db.emailOutbox.update({ where: { id: job.id }, data: { deliveryStatus: 'SENT', sentAt: new Date(), lockedAt: null, lastErrorCategory: null } });
      event('EMAIL_SENT', { orderId: job.orderId, notificationId: job.id });
      processed++;
    }
  } finally { transport.close(); }
  if (options.runMaintenance !== false) {
    await db.rateLimitBucket.deleteMany({ where: { expiresAt: { lt: new Date(Date.now() - 86400000) } } });
    await db.adminSession.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  }
  return { processed };
}
