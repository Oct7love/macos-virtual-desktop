import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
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
})
