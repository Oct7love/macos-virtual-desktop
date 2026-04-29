import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@system': path.resolve(__dirname, './src/system'),
      '@game': path.resolve(__dirname, './src/game'),
      '@shared': path.resolve(__dirname, './src/shared'),
      '@integration': path.resolve(__dirname, './src/integration'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
})