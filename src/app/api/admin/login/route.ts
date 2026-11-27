import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { database } from '@/lib/server/db';
import { verifyPassword } from '@/lib/server/passwords';
import { ADMIN_COOKIE, cookieOptions } from '@/lib/server/auth';
import { checkOrigin, clientIdentity, errorResponse, privateHeaders, rateLimit, readJson, RequestError, token, tokenHash } from '@/lib/server/security';

export const runtime = 'nodejs';
export async function POST(request: NextRequest) {
  try {
    checkOrigin(request);
    await rateLimit('login-client', clientIdentity(request), 10, 600);
    const input = z.object({ email: z.email().max(254).transform(v => v.toLowerCase()), password: z.string().min(1).max(128) }).strict().safeParse(await readJson(request, 2048));
    if (!input.success) throw new RequestError('INVALID_CREDENTIALS', 401);
    await rateLimit('login-account', input.data.email, 5, 600);
    const db = await database();
    const user = await db.adminUser.findUnique({ where: { email: input.data.email } });
    const valid = await verifyPassword(input.data.password, user?.passwordHash);
    if (!valid || !user?.active || user.role !== 'ADMIN') throw new RequestError('INVALID_CREDENTIALS', 401);
    const sessionToken = token();
    const oldToken = request.cookies.get(ADMIN_COOKIE)?.value;
    await db.$transaction(async tx => {
      if (oldToken) await tx.adminSession.deleteMany({ where: { tokenHash: tokenHash(oldToken) } });
      await tx.adminSession.create({ data: { tokenHash: tokenHash(sessionToken), userId: user.id, expiresAt: new Date(Date.now() + 28800000) } });
    });
    const response = NextResponse.json({ ok: true }, { headers: privateHeaders });
    response.cookies.set(ADMIN_COOKIE, sessionToken, cookieOptions(28800));
    return response;
  } catch (error) { return errorResponse(error); }
}
