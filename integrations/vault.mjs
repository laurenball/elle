// Password protection for a static site.
//
// After `astro build`, everything between <x-vault-start> and <x-vault-end>
// in each built HTML page is encrypted with AES-256-GCM, using a key derived from
// PORTFOLIO_PASSWORD (PBKDF2-SHA256). Only ciphertext is published: the content is
// unreadable without the password, even to someone who downloads the page source.
// The browser decrypts it after the visitor types the password (see the gate in
// src/pages/index.astro).
//
// `astro dev` never runs this, so the page shows unlocked while you edit.

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { encrypt } from '../scripts/crypto.mjs';

const START = '<x-vault-start></x-vault-start>';
const END = '<x-vault-end></x-vault-end>';

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (entry.name.endsWith('.html')) out.push(p);
  }
  return out;
}

export default function vault({ password }) {
  return {
    name: 'vault',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        if (!password) {
          throw new Error(
            'PORTFOLIO_PASSWORD is not set, so the page would be published unencrypted. ' +
              'Put PORTFOLIO_PASSWORD=... in .env (local) or in the repository secrets (GitHub).',
          );
        }
        const root = fileURLToPath(dir);
        let sealed = 0;
        for (const file of await htmlFiles(root)) {
          const html = await readFile(file, 'utf8');
          const a = html.indexOf(START);
          const b = html.indexOf(END);
          if (a === -1 || b === -1 || b < a) continue;
          const secret = html.slice(a + START.length, b);
          const payload = await encrypt(secret, password);
          // JSON is safe inside a <script> as long as "<" is escaped.
          const json = JSON.stringify(payload).replace(/</g, '\\u003c');
          const sealedHtml =
            html.slice(0, a) + `<script id="vault-data" type="application/json">${json}</script>` + html.slice(b + END.length);
          await writeFile(file, sealedHtml);
          sealed++;
        }
        if (sealed === 0) throw new Error('vault: no page contained the VAULT markers; refusing to publish.');
        logger.info(`sealed ${sealed} page(s) with AES-256-GCM`);
      },
    },
  };
}
