import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The address this site is published at. Used for canonical links and the sitemap.
export default defineConfig({
  site: 'https://bridgercoburn.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !/\/(admin|thanks)\//.test(page) })],
  image: { responsiveStyles: true },
  // Keep every script in its own file so the security policy can forbid inline scripts.
  vite: { build: { assetsInlineLimit: 0 } },
});
