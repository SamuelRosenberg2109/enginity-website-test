import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://enginitypm.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // the default CSS minifier dropped unprefixed backdrop-filter; CSS is small, so ship it unminified
  vite: { build: { cssMinify: false } },
  integrations: [sitemap({ filter: (page) => !page.includes('%D7%AA%D7%95%D7%93%D7%94') })],
});
