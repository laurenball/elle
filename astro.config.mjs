// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import vault from './integrations/vault.mjs';

// PORTFOLIO_PASSWORD comes from .env locally, or from the CI environment.
const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const password = process.env.PORTFOLIO_PASSWORD || env.PORTFOLIO_PASSWORD;

// Domain also set in public/CNAME (GitHub Pages custom domain)
export default defineConfig({
  site: 'https://elleball.com',
  integrations: [vault({ password })],
  vite: {
    plugins: [tailwindcss()],
  },
});
