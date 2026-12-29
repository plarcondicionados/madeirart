import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  /**
   * O GitHub Pages serve o site em /<nome-do-repositorio>/, e não na raiz.
   * Render, Vercel e domínio próprio servem na raiz. Por isso o caminho base
   * vem de uma variável: o workflow do Pages define VITE_BASE=/madeirart/,
   * e qualquer outra hospedagem continua funcionando sem mudar nada.
   */
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks: {
          motion: ['framer-motion'],
          vendor: ['react', 'react-dom'],
        },
      },
    },
  },
})
