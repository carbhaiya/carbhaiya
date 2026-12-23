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
  // CSS sirf ~14KB hai — HTML mein inline karne se render-blocking request
  // khatm ho jata hai aur pehla paint turant hota hai (PageSpeed, 23 Dec 2026).
  build: { inlineStylesheets: 'always' },
  compressHTML: true,
});
