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
      // Bundle only the tiny character previews, so switching works without another network request.
      assetsInlineLimit: (file) => file.includes("/role-previews/") ? true : undefined,
    },
  },
  site: 'https://yudezou.github.io',
  integrations: [mdx(), sitemap(), tailwind({ applyBaseStyles: false }), partytown({ config: { forward: ['dataLayer.push'] }})]
});
