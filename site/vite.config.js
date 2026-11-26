import { defineConfig } from 'vite';

export default defineConfig({
  // the 3D intro is lazy-loaded on its own, so its size does not block the page
  build: { chunkSizeWarningLimit: 800 },
});
