import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite config — proxy /api ไป backend ตอน dev เพื่อเลี่ยงปัญหา CORS
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.VITE_API_TARGET || 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
});
