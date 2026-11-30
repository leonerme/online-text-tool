import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['pdfjs-dist'],
  },
  ssr: {
    noExternal: ['lucide-react'],
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});
