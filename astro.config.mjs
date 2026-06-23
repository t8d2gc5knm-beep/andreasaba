// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  // PLACEHOLDER production domain — used for canonical/OG/sitemap absolute URLs.
  // Swap with the real domain at cut-over (currently architettosaba.it).
  site: 'https://www.architettosaba.it',

  integrations: [
    icon({
      iconDir: 'src/assets/icons',
    }),
    sitemap(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
