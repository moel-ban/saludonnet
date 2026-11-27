import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { test, mock } from 'node:test';
import nodemailer from 'nodemailer';
import nextEnv from '@next/env';

nextEnv.loadEnvConfig(process.cwd());

test('isolated PostgreSQL contact persistence, atomic queue, idempotency and simulated SMTP failures', {
  skip: process.env.RUN_CONSULTATION_INTEGRATION_TESTS === 'true' ? false : 'Requires isolated migrated TEST_DATABASE_URL and APP_ENV=test.',
}, async () => {
  assert.equal(process.env.APP_ENV, 'test');
  assert.ok(process.env.TEST_DATABASE_URL);
  assert.notEqual(process.env.TEST_DATABASE_URL, process.env.DATABASE_URL);
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  process.env.CONSULTATION_REQUESTS_ENABLED = 'true';
  process.env.CONSULTATION_PRIVACY_VERSION = 'test-only';
  process.env.ORDER_SECURITY_SECRET = 'integration-test-contact-secret-at-least-32-characters';
  process.env.APP_ORIGIN = 'http://localhost:3000';
  process.env.SMTP_HOST = '127.0.0.1';
  process.env.SMTP_PORT = '465';
  process.env.SMTP_USER = 'test';
  process.env.SMTP_PASSWORD = 'test';
  process.env.SMTP_FROM = 'contact@example.invalid';
  process.env.CONSULTATION_OWNER_EMAIL = 'verified@example.invalid';
  process.env.CONSULTATION_OWNER_EMAIL_VERIFIED = 'true';
  process.env.EMAIL_TEST_RECIPIENT = 'sink@example.invalid';
  process.env.EMAIL_DELIVERY_ENABLED = 'false';
  const [{ dbClient }, { createConsultation, changeConsultationStatus }, { processConsultationOutbox }] = await Promise.all([
    import('../src/lib/server/db'), import('../src/lib/server/consultations'), import('../src/lib/server/consultation-email'),
  ]);
  const db = dbClient();
  const binding = await db.environmentBinding.findUnique({ where: { id: 'orders' } });
  assert.ok(!binding || binding.environment === 'test', 'Refuses an existing non-test binding.');
  if (!binding) await db.environmentBinding.create({ data: { id: 'orders', environment: 'test' } });
  const key = randomUUID();
  const input = { idempotencyKey: key, name: 'Ana Prueba', email: 'visitor@example.invalid', phone: '', acceptPrivacy: true, website: '' };
  let id: string | undefined;
  let actorId: string | undefined;
  try {
    const actor = await db.adminUser.create({ data: { email: `consultation-test-${randomUUID()}@example.invalid`, passwordHash: 'integration-test-only' } });
    actorId = actor.id;
    const before = await db.consultationRequest.count();
    const jobsBefore = await db.consultationEmailOutbox.count();
    await assert.rejects(createConsultation({ ...input, productId: 'draft-cenforce-100' }, 'a'.repeat(64)), /INVALID_CONSULTATION/);
    assert.equal(await db.consultationRequest.count(), before);
    assert.equal(await db.consultationEmailOutbox.count(), jobsBefore);
    // Force a failure within the nested DB write to prove both records roll back.
    await assert.rejects(db.consultationRequest.create({ data: {
      reference: `CON-ROLLBACK-${randomUUID()}`, idempotencyKey: randomUUID(), requestHash: 'test', sessionTokenHash: 'test',
      name: 'Test', email: 'test@example.invalid', privacyVersion: 'test',
      notifications: { create: [{ notificationType: 'CONTACT_RECEIPT' }, { notificationType: 'CONTACT_RECEIPT' }] },
    } }));
    assert.equal(await db.consultationRequest.count(), before);
    assert.equal(await db.consultationEmailOutbox.count(), jobsBefore);
    const concurrent = await Promise.all([createConsultation(input, 'a'.repeat(64)), createConsultation(input, 'a'.repeat(64))]);
    id = concurrent[0].id;
    assert.equal(concurrent[1].id, id);
    assert.equal(concurrent.filter(result => result.created).length, 1);
    assert.equal(await db.consultationEmailOutbox.count({ where: { consultationId: id } }), 2);
    await assert.rejects(createConsultation(input, 'b'.repeat(64)), /IDEMPOTENCY_CONFLICT/);
    await assert.rejects(createConsultation({ ...input, name: 'Otro nombre' }, 'a'.repeat(64)), /IDEMPOTENCY_CONFLICT/);
    assert.deepEqual(await processConsultationOutbox(2, id), { processed: 0 });

    let delivery: 'fail' | 'accept' | 'uncertain' = 'fail';
    const recipients: string[] = [];
    // SMTP is deliberately mocked: these tests never send real email.
    mock.method(nodemailer, 'createTransport', () => ({
      async sendMail(message: { to: string }) {
        assert.equal(await db.consultationRequest.count({ where: { id } }), 1, 'Database committed before email.');
        recipients.push(message.to);
        if (delivery === 'fail') throw { code: 'ECONNECTION' };
        if (delivery === 'uncertain') throw { code: 'ETIMEDOUT', command: 'DATA' };
        return { accepted: [message.to] };
      }, close() {},
    }));
    process.env.EMAIL_DELIVERY_ENABLED = 'true';
    await processConsultationOutbox(2, id);
    assert.equal(await db.consultationRequest.count({ where: { id } }), 1);
    assert.equal(await db.consultationEmailOutbox.count({ where: { consultationId: id, deliveryStatus: 'RETRY' } }), 2);
    await db.consultationEmailOutbox.updateMany({ where: { consultationId: id }, data: { nextAttemptAt: new Date(0) } });
    process.env.CONSULTATION_OWNER_EMAIL_VERIFIED = 'false';
    delivery = 'accept';
    assert.deepEqual(await processConsultationOutbox(2, id), { processed: 1 });
    assert.equal(await db.consultationEmailOutbox.count({ where: { consultationId: id, notificationType: 'OWNER_CONTACT', deliveryStatus: 'RETRY' } }), 1);
    process.env.CONSULTATION_OWNER_EMAIL_VERIFIED = 'true';
    delivery = 'uncertain';
    await processConsultationOutbox(2, id);
    assert.equal(await db.consultationEmailOutbox.count({ where: { consultationId: id, deliveryStatus: 'UNKNOWN' } }), 1);
    assert.deepEqual(await processConsultationOutbox(2, id), { processed: 0 });
    assert.ok(recipients.length > 0 && recipients.every(value => value === 'sink@example.invalid'));
    assert.equal(await db.consultationRequest.count({ where: { id } }), 1);
    await changeConsultationStatus(id, 'NEW', 'CONTACTED', actor.id);
    assert.equal((await db.consultationRequest.findUniqueOrThrow({ where: { id } })).status, 'CONTACTED');
    assert.equal(await db.consultationStatusEvent.count({ where: { consultationId: id, actorId: actor.id, from: 'NEW', to: 'CONTACTED' } }), 1);
    await assert.rejects(changeConsultationStatus(id, 'NEW', 'CONTACTED', actor.id), /STATUS_CONFLICT/);
    await assert.rejects(changeConsultationStatus(id, 'CONTACTED', 'APPOINTMENT_PENDING', randomUUID()), /FORBIDDEN/);
  } finally {
    mock.restoreAll();
    if (id) {
      await db.consultationStatusEvent.deleteMany({ where: { consultationId: id } });
      await db.consultationEmailOutbox.deleteMany({ where: { consultationId: id } });
      await db.consultationRequest.delete({ where: { id } });
    }
    if (actorId) await db.adminUser.delete({ where: { id: actorId } });
    await db.$disconnect();
  }
});
