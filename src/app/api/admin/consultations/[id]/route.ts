import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { consultationStatuses } from '@/lib/consultation-validation';
import { ADMIN_COOKIE, requireAdmin } from '@/lib/server/auth';
import { changeConsultationStatus } from '@/lib/server/consultations';
import { checkOrigin, errorResponse, privateHeaders, rateLimit, readJson, RequestError } from '@/lib/server/security';

const status = z.enum(consultationStatuses);

export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    checkOrigin(request);
    const admin = await requireAdmin(request.cookies.get(ADMIN_COOKIE)?.value);
    await rateLimit('admin-consultation-update', admin.id, 60, 60);
    const id = z.uuid().safeParse((await context.params).id);
    const body = z.object({ from: status, to: status }).strict().safeParse(await readJson(request, 1024));
    if (!id.success || !body.success) throw new RequestError('INVALID_STATUS');
    await changeConsultationStatus(id.data, body.data.from, body.data.to, admin.id);
    return NextResponse.json({ ok: true }, { headers: privateHeaders });
  } catch (error) {
    return errorResponse(error);
  }
}
