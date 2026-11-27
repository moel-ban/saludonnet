import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, cookieOptions } from '@/lib/server/auth';
import { database } from '@/lib/server/db';
import { checkOrigin, errorResponse, privateHeaders, tokenHash } from '@/lib/server/security';
export async function POST(request: NextRequest) {
  try {
    checkOrigin(request);
    const value = request.cookies.get(ADMIN_COOKIE)?.value;
    if (value) await (await database()).adminSession.deleteMany({ where: { tokenHash: tokenHash(value) } });
    const response = NextResponse.json({ ok: true }, { headers: privateHeaders });
    response.cookies.set(ADMIN_COOKIE, '', cookieOptions(0));
    return response;
  } catch (error) { return errorResponse(error); }
}
