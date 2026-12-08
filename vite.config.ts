import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 5188,
    strictPort: true,
    watch: {
      ignored: ['**/.impeccable/**', '**/docs/**', '**/dist/**', '**/.tmp/**', '**/*.tmpdir/**', '**/.*'],
    },
  },
  preview: { port: 5188, strictPort: true },
})
