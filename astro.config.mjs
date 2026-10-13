// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Domain also set in .forgejo/workflows/deploy.yml and public/_redirects
export default defineConfig({
  site: 'https://elleball.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
