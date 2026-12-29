import 'dotenv/config';
import { execSync } from 'node:child_process';
if (!process.env.TEST_DATABASE_URL) throw new Error('Set TEST_DATABASE_URL in server/.env');
process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
execSync('npx prisma migrate deploy && npx prisma generate && npx vitest run', { stdio: 'inherit' });
