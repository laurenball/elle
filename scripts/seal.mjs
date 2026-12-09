// Encrypts src/data/profile.ts into src/data/profile.sealed.json, the only form
// of your portfolio text that goes into git. Runs automatically before every
// commit (see .githooks/pre-commit). Does nothing if the text hasn't changed,
// so commits don't churn the sealed file.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { encrypt, decrypt, getPassword, NO_PASSWORD } from './crypto.mjs';

const SRC = 'src/data/profile.ts';
const OUT = 'src/data/profile.sealed.json';

const password = getPassword();
if (!password) { console.error(`seal: ${NO_PASSWORD}`); process.exit(1); }
if (!existsSync(SRC)) { console.error(`seal: ${SRC} not found. Run "npm run unseal" first.`); process.exit(1); }

const text = readFileSync(SRC, 'utf8');
if (existsSync(OUT)) {
  try {
    if ((await decrypt(JSON.parse(readFileSync(OUT, 'utf8')), password)) === text) {
      console.log('seal: profile unchanged');
      process.exit(0);
    }
  } catch {
    // Different password, or a corrupt file: re-seal below.
  }
}
writeFileSync(OUT, JSON.stringify(await encrypt(text, password), null, 2) + '\n');
console.log(`seal: encrypted ${SRC} → ${OUT}`);
