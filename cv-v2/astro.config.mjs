import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public URL is used for canonical links, Open Graph tags and the sitemap.
// Priority: SITE_URL (set it once you have a custom domain) → URL (set automatically
// by Netlify during builds) → a local fallback for development.
const site = (process.env.SITE_URL || process.env.URL || 'http://localhost:4321').replace(/\/$/, '');

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
