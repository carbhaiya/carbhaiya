import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change this to the final domain before launch, e.g. https://carbhaiya.in
export default defineConfig({
  site: 'https://carbhaiya.in',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
