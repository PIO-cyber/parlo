import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// En GitHub Pages la app vive en /parlo/; en local, en la raíz.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/parlo/' : '/',
  plugins: [react(), tailwindcss()],
  build: { chunkSizeWarningLimit: 700 },
})
