import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://carbhaiya.in',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/search/') && !page.includes('/admin/'),
      changefreq: 'weekly',
      priority: 0.7,
    }),
  ],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
