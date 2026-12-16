// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://davidzatara.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/world/') && !/\/(how-he-works|press|story)\/$/.test(page), lastmod: new Date() })],
  build: { inlineStylesheets: 'auto' },
});
