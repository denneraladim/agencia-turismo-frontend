
/// <reference types="vitest" />
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    port: 5174,
    // /api vai para a API, como faz a Vercel no site publicado (vercel.json)
    proxy: {
      '^/api/': {
        target: loadEnv(mode, '.', 'VITE_').VITE_API_URL ?? 'http://localhost:3001',
        changeOrigin: true,
        rewrite: (caminho) => caminho.replace(/^\/api/, ''),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
}))
