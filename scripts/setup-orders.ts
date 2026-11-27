
import nextEnv from '@next/env';
import { z } from 'zod';

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const { dbClient } = await import('../src/lib/server/db');
const { environment, appOrigin, serverSecret } =
  await import('../src/lib/server/config');
const { hashPassword } =
  await import('../src/lib/server/passwords');

let db: ReturnType<typeof dbClient> | undefined;

try {
  // 1. Validate the environment and security configuration
  const env = environment();
  appOrigin();
  serverSecret();

  if (process.env.SETUP_CONFIRM_ENV !== env) {
    throw new Error('EXPLICIT_ENVIRONMENT_CONFIRMATION_REQUIRED');
  }

  // 2. Protect the isolated test database
  if (env === 'test') {
    const runtimeUrl = new URL(process.env.DATABASE_URL ?? '');
    const directUrl = new URL(
      process.env.DIRECT_DATABASE_URL ?? ''
    );

    if (
      runtimeUrl.pathname !== '/saludonnet_test' ||
      directUrl.pathname !== '/saludonnet_test'
    ) {
      throw new Error('TEST_DATABASE_MISMATCH');
    }
  }

  // 3. Validate administrator credentials
  const email = z.email()
    .parse(process.env.ADMIN_BOOTSTRAP_EMAIL)
    .toLowerCase();

  const password = z.string()
    .min(16)
    .max(128)
    .parse(process.env.ADMIN_BOOTSTRAP_PASSWORD);

  // 4. Initialize the database connection
  db = dbClient();

  // Establish the connection before starting the transaction
  await db.$connect();

  // Hash the password outside the transaction
  const hash = await hashPassword(password);

  // 5. Create the initial administrator atomically
  await db.$transaction(
    async (tx) => {
      const binding = await tx.environmentBinding.findUnique({
        where: { id: 'orders' },
      });

      if (binding && binding.environment !== env) {
        throw new Error('ENVIRONMENT_MISMATCH');
      }

      if (!binding) {
        await tx.environmentBinding.create({
          data: {
            id: 'orders',
            environment: env,
          },
        });
      }

      const adminCount = await tx.adminUser.count();

      if (adminCount > 0) {
        throw new Error('ADMIN_ALREADY_EXISTS');
      }

      await tx.adminUser.create({
        data: {
          email,
          passwordHash: hash,
        },
      });
    },
    {
      maxWait: 10000,
      timeout: 30000,
    }
  );

  console.info(
    'Environment binding and initial administrator created. ' +
    'Remove bootstrap credentials from the environment.'
  );

} catch (error) {
  const err = error as {
    name?: string;
    code?: string;
  };

  console.error('ADMIN_SETUP_FAILED');
  console.error('ERROR_NAME:', err?.name ?? 'UNKNOWN');
  console.error('ERROR_CODE:', err?.code ?? 'NO_CODE');

  process.exitCode = 1;

} finally {
  await db?.$disconnect();
}

