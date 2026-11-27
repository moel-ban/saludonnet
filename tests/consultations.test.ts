import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canTransitionConsultation, consultationSchema } from '../src/lib/consultation-validation';
import { consultationReceipt, verifiedConsultationRecipient } from '../src/lib/server/consultation-email';
import { smtpSettings, smtpTransportSettings } from '../src/lib/server/config';
import { consultationsOperational } from '../src/lib/server/consultations';
import type { ConsultationRequest } from '../src/generated/prisma/client';

const input = { idempotencyKey: '1035bde7-c3fa-4ee2-a465-3ffb4b2ad6cc', name: 'Ana María', email: 'ANA@example.invalid', acceptPrivacy: true, website: '' };

test('general contact accepts only necessary fields and requires consent', () => {
  assert.equal(consultationSchema.parse(input).email, 'ana@example.invalid');
  assert.equal(consultationSchema.safeParse({ ...input, phone: '+34 600 000 000' }).success, true);
  for (const extra of [{ productId: 'draft-cenforce-100' }, { items: [] }, { quantity: 1 }, { message: 'medical history' }, { prescription: 'file' }]) {
    assert.equal(consultationSchema.safeParse({ ...input, ...extra }).success, false);
  }
  for (const invalid of [{ acceptPrivacy: false }, { email: 'invalid' }, { phone: '1' }, { name: '<script>' }, { website: 'spam' }, { name: '' }]) {
    assert.equal(consultationSchema.safeParse({ ...input, ...invalid }).success, false);
  }
});

test('contact receipt is informational and contains no selected products or invented links', () => {
  const request = { reference: 'CON-TEST', name: '<Ana>', email: 'ana@example.invalid', phone: '+34 600 000 000' } as ConsultationRequest;
  const visitor = consultationReceipt(request, false);
  assert.match(visitor.subject, /Solicitud de consulta/);
  assert.match(visitor.text, /No hay una cita programada/);
  assert.doesNotMatch(visitor.text, /https?:|Cenforce|Vidalista|Kamagra|ana@example/);
  const owner = consultationReceipt(request, true);
  assert.match(owner.html, /&lt;Ana&gt;/);
  assert.doesNotMatch(owner.html, /<Ana>/);
});

test('business recipient requires explicit verification', () => {
  const oldAddress = process.env.CONSULTATION_OWNER_EMAIL;
  const oldVerified = process.env.CONSULTATION_OWNER_EMAIL_VERIFIED;
  try {
    process.env.CONSULTATION_OWNER_EMAIL = 'unverified@gmail.com';
    process.env.CONSULTATION_OWNER_EMAIL_VERIFIED = 'false';
    assert.equal(verifiedConsultationRecipient(), null);
    process.env.CONSULTATION_OWNER_EMAIL_VERIFIED = 'true';
    process.env.CONSULTATION_OWNER_EMAIL = 'not-an-email';
    assert.equal(verifiedConsultationRecipient(), null);
    process.env.CONSULTATION_OWNER_EMAIL = 'verified@example.invalid';
    assert.equal(verifiedConsultationRecipient(), 'verified@example.invalid');
  } finally {
    if (oldAddress === undefined) delete process.env.CONSULTATION_OWNER_EMAIL; else process.env.CONSULTATION_OWNER_EMAIL = oldAddress;
    if (oldVerified === undefined) delete process.env.CONSULTATION_OWNER_EMAIL_VERIFIED; else process.env.CONSULTATION_OWNER_EMAIL_VERIFIED = oldVerified;
  }
});

test('consultation SMTP transport does not depend on the commerce owner address', () => {
  const keys = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASSWORD', 'SMTP_FROM', 'OWNER_EMAIL'] as const;
  const previous = Object.fromEntries(keys.map(key => [key, process.env[key]]));
  try {
    process.env.SMTP_HOST = 'smtp.example.invalid';
    process.env.SMTP_PORT = '465';
    process.env.SMTP_USER = 'consultations';
    process.env.SMTP_PASSWORD = 'test-only';
    process.env.SMTP_FROM = 'contact@example.invalid';
    delete process.env.OWNER_EMAIL;
    assert.equal(smtpTransportSettings().from, 'contact@example.invalid');
    assert.throws(() => smtpSettings());
  } finally {
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key]; else process.env[key] = previous[key];
    }
  }
});

test('consultation statuses require deliberate manual progression', () => {
  assert.equal(canTransitionConsultation('NEW', 'CONTACTED'), true);
  assert.equal(canTransitionConsultation('NEW', 'APPOINTMENT_SCHEDULED'), false);
  assert.equal(canTransitionConsultation('CONTACTED', 'APPOINTMENT_PENDING'), true);
  assert.equal(canTransitionConsultation('APPOINTMENT_PENDING', 'APPOINTMENT_SCHEDULED'), true);
  assert.equal(canTransitionConsultation('APPOINTMENT_SCHEDULED', 'CLOSED'), true);
  assert.equal(canTransitionConsultation('CLOSED', 'NEW'), false);
});

test('form readiness fails closed before attempting a database connection', async () => {
  const keys = ['APP_ENV', 'APP_ORIGIN', 'DATABASE_URL', 'CONSULTATION_REQUESTS_ENABLED', 'CONSULTATION_PRIVACY_VERSION', 'ORDER_SECURITY_SECRET'] as const;
  const previous = Object.fromEntries(keys.map(key => [key, process.env[key]]));
  try {
    for (const key of keys) delete process.env[key];
    assert.equal(await consultationsOperational(), false);
  } finally {
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key]; else process.env[key] = previous[key];
    }
  }
});
