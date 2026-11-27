import { NextRequest, NextResponse, after } from 'next/server';
import { consultationSchema } from '@/lib/consultation-validation';
import { cookieOptions } from '@/lib/server/auth';
import { consultationsConfigured, consultationsOperational, createConsultation } from '@/lib/server/consultations';
import { processConsultationOutbox } from '@/lib/server/consultation-email';
import { checkOrigin, clientIdentity, errorResponse, privateHeaders, rateLimit, readJson, RequestError, token } from '@/lib/server/security';
import { event } from '@/lib/server/events';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;
const COOKIE = 'son_consultation';

export async function GET(request: NextRequest) {
  const enabled = await consultationsOperational();
  const response = NextResponse.json({ enabled }, { headers: privateHeaders });
  if (enabled && !/^[a-f0-9]{64}$/.test(request.cookies.get(COOKIE)?.value || '')) {
    response.cookies.set(COOKIE, token(), cookieOptions(86400));
  }
  return response;
}

export async function POST(request: NextRequest) {
  try {
    checkOrigin(request);
    if (!consultationsConfigured()) throw new RequestError('CONSULTATIONS_UNAVAILABLE', 503);
    const session = request.cookies.get(COOKIE)?.value || '';
    if (!/^[a-f0-9]{64}$/.test(session)) throw new RequestError('SESSION_REQUIRED', 403);
    const parsed = consultationSchema.safeParse(await readJson(request, 4096));
    if (!parsed.success) throw new RequestError('INVALID_CONSULTATION');
    const client = clientIdentity(request);
    if (client !== 'shared') await rateLimit('contact-client', client, 10, 600);
    await rateLimit('contact-global', 'all', 100, 600);
    await rateLimit('contact-session', session, 5, 600);
    await rateLimit('contact-email', parsed.data.email, 3, 600);
    const result = await createConsultation(parsed.data, session);
    after(async () => {
      try { await processConsultationOutbox(2, result.id); }
      catch { event('EMAIL_FAILED', { requestId: result.id, category: 'CONTACT_WORKER_UNAVAILABLE' }); }
    });
    return NextResponse.json({ ok: true, reference: result.reference }, { status: result.created ? 201 : 200, headers: privateHeaders });
  } catch (error) { return errorResponse(error); }
}
