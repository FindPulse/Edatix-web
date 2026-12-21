import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/make-preview/',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: '../public/make-preview',
    emptyOutDir: true,
  },
})
