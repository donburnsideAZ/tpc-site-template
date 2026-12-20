// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com', // change to your live address (same as url in src/site.config.ts)
  trailingSlash: 'ignore',
});
