// @ts-check
import { defineConfig } from 'astro/config';
import pdf from 'astro-pdf';

// https://astro.build/config
export default defineConfig({
  build: {
    format: 'file',
  },

  integrations: [
    pdf({
      pages: {
        '/document.html': '/document.pdf',
      },
    }),
  ],
});