import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ana-cervantes.abadsolus.com',
  compressHTML: true,
  devToolbar: {
    enabled: false,
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
