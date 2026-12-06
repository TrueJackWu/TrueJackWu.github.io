// @ts-check
import { defineConfig } from 'astro/config';

// User site: https://truejackwu.github.io — served from the domain root,
// so no `base` is needed.
export default defineConfig({
  site: 'https://truejackwu.github.io',
  build: {
    inlineStylesheets: 'auto',
  },
});
