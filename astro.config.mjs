import { defineConfig } from 'astro/config';

export default defineConfig({
  // Scripts and styles stay in external files so the nginx Content-Security-Policy can be strict.
  build: { inlineStylesheets: 'never' },
  vite: {
    build: { assetsInlineLimit: 0 },
    // File events do not cross the Windows -> Linux container boundary, so the dev service polls.
    server: { watch: { usePolling: process.env.USE_POLLING === 'true' } },
  },
});
