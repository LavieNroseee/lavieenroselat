import { defineConfig } from 'vite'

export default defineConfig({
  base: './', // 🔥 IMPORTANTE para hosting compartido
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})