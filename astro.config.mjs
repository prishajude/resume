// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://prishajude.github.io',
  integrations: [sitemap()],
  build: { format: 'directory' },
  image: { layout: 'constrained' },
});
