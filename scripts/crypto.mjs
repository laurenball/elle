// Shared encryption helpers: AES-256-GCM with a key derived from the password
// by PBKDF2-SHA256. Used to seal the built page (integrations/vault.mjs) and the
// portfolio source text (scripts/seal.mjs, scripts/unseal.mjs).

import { readFileSync, existsSync } from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

export const ITERATIONS = 600_000;

async function deriveKey(password, salt, iterations, usage) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    [usage],
  );
}

export async function encrypt(plaintext, password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt, ITERATIONS, 'encrypt');
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(plaintext));
  const b64 = (u8) => Buffer.from(u8).toString('base64');
  return { v: 1, iter: ITERATIONS, salt: b64(salt), iv: b64(iv), ct: b64(new Uint8Array(ct)) };
}

// Throws if the password is wrong or the data was altered.
export async function decrypt(payload, password) {
  const u = (s) => Buffer.from(s, 'base64');
  const key = await deriveKey(password, u(payload.salt), payload.iter, 'decrypt');
  const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u(payload.iv) }, key, u(payload.ct));
  return new TextDecoder().decode(pt);
}

// PORTFOLIO_PASSWORD from the environment, else from .env in the project root.
export function getPassword() {
  if (process.env.PORTFOLIO_PASSWORD) return process.env.PORTFOLIO_PASSWORD;
  if (existsSync('.env')) {
    const m = readFileSync('.env', 'utf8').match(/^\s*PORTFOLIO_PASSWORD\s*=\s*(.*)\s*$/m);
    if (m) return m[1].replace(/^(['"])(.*)\1$/, '$2');
  }
  return '';
}

export const NO_PASSWORD =
  'PORTFOLIO_PASSWORD is not set. Add a line PORTFOLIO_PASSWORD=yourpassword to the .env file ' +
  '(locally), or set it as a repository secret (GitHub).';
