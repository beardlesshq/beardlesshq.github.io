// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://beardless.io',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // keep the page self-contained: all CSS inlined, as before
    inlineStylesheets: 'always',
  },
});
