import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { ADMIN_COOKIE, requireAdmin } from '@/lib/server/auth';
import { changeOrderStatus } from '@/lib/server/orders';
import { checkOrigin, errorResponse, privateHeaders, rateLimit, readJson, RequestError } from '@/lib/server/security';
const status = z.enum(['NEW', 'CONFIRMED', 'SHIPPED', 'COMPLETED', 'CANCELLED']);
export async function PATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    checkOrigin(request);
    const admin = await requireAdmin(request.cookies.get(ADMIN_COOKIE)?.value);
    await rateLimit('admin-update', admin.id, 60, 60);
    const id = z.uuid().safeParse((await context.params).id);
    const body = z.object({ from: status, to: status }).strict().safeParse(await readJson(request, 1024));
    if (!id.success || !body.success) throw new RequestError('INVALID_STATUS');
    await changeOrderStatus(id.data, body.data.from, body.data.to, admin.id);
    return NextResponse.json({ ok: true }, { headers: privateHeaders });
  } catch (error) { return errorResponse(error); }
}
