// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from "@astrojs/tailwind";

import partytown from '@astrojs/partytown';

// https://astro.build/config
export default defineConfig({
  vite: {
    build: {
      // Keep small fallback artwork available as soon as the homepage is interactive.
      assetsInlineLimit: (file) => /\/(role|profile)-previews\//.test(file) ? true : undefined,
    },
  },
  site: 'https://yudezou.github.io',
  integrations: [mdx(), sitemap(), tailwind({ applyBaseStyles: false }), partytown({ config: { forward: ['dataLayer.push'] }})]
});
