import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change this to the final domain before launch, e.g. https://carbhaiya.pages.dev
export default defineConfig({
  site: 'https://carbhaiya.pages.dev',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
