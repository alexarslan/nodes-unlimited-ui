import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  build: { outDir: 'build' },
  plugins: [react(), VitePWA({
    strategies: 'injectManifest',
    manifest: false,
    injectRegister: null,
    srcDir: 'src',
    filename: 'service-worker.js',
    injectManifest: { maximumFileSizeToCacheInBytes: 5 * 1024 * 1024 },
  })],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.js'],
    globals: true,
  },
});
