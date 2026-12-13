import path from 'path';
import { defineConfig } from 'vite';

// Question generation runs through Django; do not inject provider secrets into browser code.
export default defineConfig({
  server: { proxy: { '/api': 'http://127.0.0.1:8000' } },
  resolve: {
    alias: { '@': path.resolve(__dirname, '.') },
  },
});
