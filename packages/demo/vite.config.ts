import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@clinical/react-bodymap': path.resolve(__dirname, '../bodymap/src/index.ts'),
    },
  },
  server: {
    port: 5174,
  },
})
