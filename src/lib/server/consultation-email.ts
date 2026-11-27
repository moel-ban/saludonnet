import 'server-only';
import { z } from 'zod';
import type { ConsultationRequest } from '@/generated/prisma/client';
import { appOrigin, environment, smtpTransportSettings } from './config';
import { database } from './db';
import { classifySmtpError, createMailTransport, escapeHtml } from './email';
import { event } from './events';

export function consultationReceipt(request: ConsultationRequest, owner: boolean) {
  const text = [
    `Solicitud general de consulta recibida: ${request.reference}`,
    ...(owner ? [`Nombre: ${request.name}`, `Email de contacto: ${request.email}`, ...(request.phone ? [`Teléfono de contacto: ${request.phone}`] : [])]
      : ['Hemos recibido tu solicitud general de consulta.']),
    'Este mensaje confirma únicamente la recepción. No constituye una compra, una prescripción ni una autorización de dispensación. No hay una cita programada.',
    'Cuando corresponda, un profesional sanitario indicará por separado cómo acceder a un canal de consulta seguro. No envíes recetas, informes ni datos de salud por correo electrónico.',
  ].join('\n');
  return { subject: `Solicitud de consulta ${request.reference}`, text, html: `<div lang="es"><h1>Solicitud de consulta recibida</h1><p>${escapeHtml(text).replaceAll('\n', '<br>')}</p></div>` };
}

export function verifiedConsultationRecipient() {
  const parsed = z.email().safeParse(process.env.CONSULTATION_OWNER_EMAIL?.trim());
  return process.env.CONSULTATION_OWNER_EMAIL_VERIFIED === 'true' && parsed.success ? parsed.data : null;
}

export async function processConsultationOutbox(limit = 2, consultationId?: string) {
  if (process.env.EMAIL_DELIVERY_ENABLED !== 'true') return { processed: 0 };
  const settings = smtpTransportSettings();
  const env = environment();
  const sink = z.email().safeParse(process.env.EMAIL_TEST_RECIPIENT);
  if (env !== 'production' && !sink.success) throw new Error('TEST_RECIPIENT_REQUIRED');
  const owner = verifiedConsultationRecipient();
  const db = await database();
  await db.consultationEmailOutbox.updateMany({
    where: { deliveryStatus: 'PROCESSING', lockedAt: { lt: new Date(Date.now() - 300000) } },
    data: { deliveryStatus: 'UNKNOWN', lastErrorCategory: 'WORKER_INTERRUPTED' },
  });
  const transport = createMailTransport(settings);
  let processed = 0;
  try {
    for (let n = 0; n < Math.min(limit, 5); n++) {
      const rows = await db.$queryRaw<Array<{ id: string }>>`
        UPDATE "ConsultationEmailOutbox" SET "deliveryStatus" = 'PROCESSING', "lockedAt" = (NOW() AT TIME ZONE 'UTC'),
          "retryCount" = "retryCount" + 1, "updatedAt" = (NOW() AT TIME ZONE 'UTC')
        WHERE "id" = (SELECT "id" FROM "ConsultationEmailOutbox"
          WHERE "deliveryStatus" IN ('PENDING', 'RETRY') AND "nextAttemptAt" <= (NOW() AT TIME ZONE 'UTC') AND "retryCount" < 3
          AND ("notificationType" = 'CONTACT_RECEIPT' OR ${Boolean(owner)})
          AND (${consultationId ?? null}::uuid IS NULL OR "consultationId" = ${consultationId ?? null}::uuid)
          ORDER BY "createdAt" LIMIT 1 FOR UPDATE SKIP LOCKED) RETURNING "id"`;
      if (!rows.length) break;
      const job = await db.consultationEmailOutbox.findUniqueOrThrow({ where: { id: rows[0].id }, include: { consultation: true } });
      const recipient = job.notificationType === 'OWNER_CONTACT' ? owner! : job.consultation.email;
      try {
        const result = await transport.sendMail({
          from: settings.from, to: env === 'production' ? recipient : sink.data!,
          messageId: `<consultation-${job.id}@${new URL(appOrigin()).hostname}>`,
          ...consultationReceipt(job.consultation, job.notificationType === 'OWNER_CONTACT'),
        });
        if (!result.accepted?.length) throw { responseCode: 550 };
      } catch (error) {
        const failure = classifySmtpError(error);
        await db.consultationEmailOutbox.update({ where: { id: job.id }, data: {
          deliveryStatus: failure.uncertain ? 'UNKNOWN' : failure.retry && job.retryCount < 3 ? 'RETRY' : 'FAILED',
          lastErrorCategory: failure.category, lockedAt: null,
          nextAttemptAt: new Date(Date.now() + 60000 * 2 ** job.retryCount),
        } });
        event('EMAIL_FAILED', { requestId: job.consultationId, notificationId: job.id, category: failure.category });
        processed++; continue;
      }
      // Never retry automatically after uncertain SMTP acceptance or a failed
      // post-send DB update; stale PROCESSING jobs become UNKNOWN.
      await db.consultationEmailOutbox.update({ where: { id: job.id }, data: { deliveryStatus: 'SENT', sentAt: new Date(), lockedAt: null, lastErrorCategory: null } });
      event('EMAIL_SENT', { requestId: job.consultationId, notificationId: job.id });
      processed++;
    }
  } finally { transport.close(); }
  return { processed };
}
