import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// En GitHub Pages la app vive en /parlo/; en local, en la raíz.
export default defineConfig({
  base: process.env.GITHUB_PAGES ? '/parlo/' : '/',
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 700,
    // Librerías en archivos aparte: al actualizar la app, el celular solo vuelve a bajar lo que cambió
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return
          if (/[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'
          if (/[\\/](framer-motion|motion-dom|motion-utils)[\\/]/.test(id)) return 'motion'
          if (id.includes('@supabase')) return 'supabase'
          if (id.includes('chess.js')) return 'chess'
        },
      },
    },
  },
})
