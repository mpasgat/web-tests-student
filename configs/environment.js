import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { fileURLToPath } from 'node:url';

const envPath = fileURLToPath(new URL('../.env', import.meta.url));
if (existsSync(envPath)) {
  loadEnvFile(envPath);
}

export const baseURL = process.env.BASE_URL || 'https://testboard.avito.com';

if (!['http:', 'https:'].includes(new URL(baseURL).protocol)) {
  throw new Error('BASE_URL должен начинаться с http:// или https://');
}

export function loadCredentials() {
  const email = process.env.E2E_USER_EMAIL?.trim();
  const password = process.env.E2E_USER_PASSWORD;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
    throw new Error('Заполните E2E_USER_EMAIL и E2E_USER_PASSWORD учебного аккаунта в .env');
  }

  return { email, password };
}
