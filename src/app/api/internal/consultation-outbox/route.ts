import { NextRequest } from 'next/server';
import { processConsultationOutbox } from '@/lib/server/consultation-email';
import { equalSecret, errorResponse, privateHeaders, RequestError } from '@/lib/server/security';

export const runtime = 'nodejs';
export const maxDuration = 120;

export async function POST(request: NextRequest) {
  try {
    const secret = process.env.EMAIL_WORKER_SECRET;
    if (!secret || secret.length < 32 || !equalSecret(request.headers.get('authorization') || '', `Bearer ${secret}`)) throw new RequestError('UNAUTHORIZED', 401);
    return Response.json(await processConsultationOutbox(2), { headers: privateHeaders });
  } catch (error) { return errorResponse(error); }
}
