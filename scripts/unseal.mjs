// Decrypts src/data/profile.sealed.json back into src/data/profile.ts.
// Runs automatically before `npm run dev` and `npm run build` when profile.ts is
// missing (a fresh clone, or the GitHub build). Never overwrites an existing
// profile.ts unless run with --force.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { decrypt, getPassword, NO_PASSWORD } from './crypto.mjs';

const SRC = 'src/data/profile.ts';
const SEALED = 'src/data/profile.sealed.json';
const force = process.argv.includes('--force');

if (existsSync(SRC) && !force) process.exit(0);
if (!existsSync(SEALED)) { console.error(`unseal: ${SEALED} not found.`); process.exit(1); }

const password = getPassword();
if (!password) { console.error(`unseal: ${NO_PASSWORD}`); process.exit(1); }

try {
  const text = await decrypt(JSON.parse(readFileSync(SEALED, 'utf8')), password);
  // Keep a copy of any local edits that would be overwritten.
  if (existsSync(SRC) && readFileSync(SRC, 'utf8') !== text) {
    writeFileSync(SRC + '.bak', readFileSync(SRC));
    console.log(`unseal: your previous ${SRC} was saved as ${SRC}.bak`);
  }
  writeFileSync(SRC, text);
  console.log(`unseal: decrypted ${SEALED} → ${SRC}`);
} catch {
  console.error('unseal: wrong password (or the sealed file is damaged).');
  process.exit(1);
}
