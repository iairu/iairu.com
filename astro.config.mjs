import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import postbuild from './integrations/postbuild.mjs';
import { readFileSync } from 'node:fs';

const vercel = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'));

const site = process.env.SITE_URL || 'https://iairu.com';

export default defineConfig({
  site,
  trailingSlash: 'always',
  // CSS is small (~9 kB gzipped); inlining it removes the render-blocking request on first paint
  build: { format: 'directory', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', sk: 'sk' } },
      filter: (page) => new URL(page).pathname !== '/',
    }),
    postbuild(), // after sitemap: WebP, image sizes, sitemap lastmod/images
  ],
  // URLs of the previous Sapper site and the old static graphic-design portfolio. vercel.json is the single
  // source: Vercel answers them with real 308s, and Astro still writes meta-refresh pages for other hosts.
  redirects: Object.fromEntries(vercel.redirects.map((r) => [r.source.replace('{/}?', ''), r.destination])),
});
