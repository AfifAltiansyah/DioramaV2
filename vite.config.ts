import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: './',
  server: {
    port: 3000,
    open: '/index.html',
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        services: resolve(__dirname, 'services.html'),
        portfolio: resolve(__dirname, 'portfolio.html'),
        films: resolve(__dirname, 'films.html'),
        photography: resolve(__dirname, 'photography.html'),
        studio: resolve(__dirname, 'studio.html'),
        webDesign: resolve(__dirname, 'web-design.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
})
