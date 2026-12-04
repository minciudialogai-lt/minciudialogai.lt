import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  site: 'https://minciudialogai.lt',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    '/informacija-apie-konsultacijas': '/',
    '/informacija-apie-konsultacijas/apie-mane': '/apie-mane',
  },
});