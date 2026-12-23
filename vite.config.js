import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'es2022',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        bench: resolve(__dirname, 'bench.html'),
        modern: resolve(__dirname, 'modern.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/')) return 'instrument-vendor';
          if (id.includes('/node_modules/gsap/')) return 'motion-vendor';
        },
      },
    },
  },
});
