// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://prishajude.github.io',
  // Served from the 'resume' repository → https://prishajude.github.io/resume/
  base: '/resume',
  integrations: [sitemap()],
  build: { format: 'directory' },
  image: { layout: 'constrained' },
});
