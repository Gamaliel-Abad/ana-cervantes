import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://anacervantes.com.mx',
  compressHTML: true,
  devToolbar: {
    enabled: false,
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
