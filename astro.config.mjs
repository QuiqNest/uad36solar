import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://uad36solar.com',
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
    sitemap(),
  ],
  vite: {
    build: {
      // Never inline font files as data: URIs. Vite inlines assets under 4 kB by
      // default, which turned the small JetBrains Mono Cyrillic subset into a
      // data: URI that the site's `font-src 'self'` CSP then blocked on every
      // page load. Keeping fonts as real files keeps the CSP strict.
      assetsInlineLimit: (filePath) => (/\.(woff2?|ttf|otf|eot)$/i.test(filePath) ? false : undefined),
    },
  },
});
