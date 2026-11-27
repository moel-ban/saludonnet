import 'server-only';
import { database } from './db';
import { tokenHash, RequestError } from './security';
import { secureCookies } from './config';

export const ADMIN_COOKIE = 'son_admin';
export const CHECKOUT_COOKIE = 'son_checkout';
export function cookieOptions(maxAge: number) {
  return { httpOnly: true, secure: secureCookies(), sameSite: 'strict' as const, priority: 'high' as const, path: '/', maxAge };
}
export async function getAdmin(sessionToken?: string) {
  if (!sessionToken || !/^[a-f0-9]{64}$/.test(sessionToken)) return null;
  const session = await (await database()).adminSession.findUnique({ where: { tokenHash: tokenHash(sessionToken) }, include: { user: true } });
  if (!session || session.expiresAt <= new Date() || !session.user.active || session.user.role !== 'ADMIN') return null;
  return { id: session.user.id, email: session.user.email };
}
export async function requireAdmin(sessionToken?: string) {
  const admin = await getAdmin(sessionToken);
  if (!admin) throw new RequestError('UNAUTHORIZED', 401);
  return admin;
}
