import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base configurable:
//   npm run build            -> rutas relativas ('./'), sirve en casi cualquier hosting estático
//   npm run build:gh         -> --base=/estudio/  (GitHub Pages en usuario.github.io/estudio/)
//   BASE_PATH=/otra/ npm run build
export default defineConfig({
  base: process.env.BASE_PATH || './',
  plugins: [react()],
  build: { assetsInlineLimit: 0 }
})
