import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // "@/..." maps to "src/..." so imports stay short and location-independent.
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  base: '/zadu-darain/'
});
