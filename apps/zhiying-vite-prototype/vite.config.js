import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: { manualChunks: { framework: ['react', 'react-dom', 'react-router-dom'] } },
    },
  },
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
