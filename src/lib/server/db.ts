import 'server-only';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';
import { environment } from './config';

const globalDb = globalThis as unknown as { ordersDb?: PrismaClient };

export function verifiedPostgresUrl(connectionString: string) {
  const url = new URL(connectionString);
  if (!['postgres:', 'postgresql:'].includes(url.protocol)) throw new Error('DATABASE_URL_INVALID');
  const sslMode = url.searchParams.get('sslmode');
  const localDevelopmentDatabase = process.env.APP_ENV === 'development'
    && ['localhost', '127.0.0.1', '::1'].includes(url.hostname);
  if (localDevelopmentDatabase && (!sslMode || ['disable', 'prefer', 'require'].includes(sslMode))) {
    url.searchParams.set('sslmode', 'disable');
    return url.toString();
  }
  if (!sslMode || sslMode === 'prefer' || sslMode === 'require' || sslMode === 'verify-ca') {
    url.searchParams.set('sslmode', 'verify-full');
  } else if (sslMode !== 'verify-full') throw new Error('DATABASE_SSL_REQUIRED');
  return url.toString();
}

export function dbClient() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_NOT_CONFIGURED');
  if (!globalDb.ordersDb) {
    globalDb.ordersDb = new PrismaClient({
      adapter: new PrismaPg({ connectionString: verifiedPostgresUrl(process.env.DATABASE_URL), max: 3, connectionTimeoutMillis: 15000, idleTimeoutMillis: 10000 }),
      log: [],
    });
  }
  return globalDb.ordersDb;
}
export async function database() {
  const db = dbClient();
  const binding = await db.environmentBinding.findUnique({ where: { id: 'orders' } });
  if (!binding || binding.environment !== environment()) throw new Error('DATABASE_ENVIRONMENT_MISMATCH');
  return db;
}
