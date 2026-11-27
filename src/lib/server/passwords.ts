import 'server-only';
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

async function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => scrypt(password, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (error, key) => error ? reject(error) : resolve(key)));
}
export async function hashPassword(password: string) {
  if (password.length < 16 || password.length > 128) throw new Error('PASSWORD_LENGTH');
  const salt = randomBytes(16).toString('hex');
  return `scrypt:${salt}:${(await derive(password, salt)).toString('hex')}`;
}
export async function verifyPassword(password: string, hash?: string) {
  const parts = hash?.split(':');
  const valid = parts?.length === 3 && parts[0] === 'scrypt' && /^[a-f0-9]{32}$/.test(parts[1]) && /^[a-f0-9]{128}$/.test(parts[2]);
  const actual = await derive(password, valid ? parts[1] : '0'.repeat(32));
  return Boolean(valid && timingSafeEqual(actual, Buffer.from(parts![2], 'hex')));
}
