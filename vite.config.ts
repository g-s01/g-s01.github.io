// Vite config: React + Tailwind plugins, `@` alias, and GitHub Pages base path.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// Serve public/now/index.html at /now/ in dev/preview (prod hosts do this natively).
const nowPage = {
  name: 'now-page',
  configureServer(server: { middlewares: { use: (fn: (req: { url?: string }, _res: unknown, next: () => void) => void) => void } }) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === '/now' || req.url === '/now/') req.url = '/now/index.html'
      next()
    })
  },
  configurePreviewServer(server: { middlewares: { use: (fn: (req: { url?: string }, _res: unknown, next: () => void) => void) => void } }) {
    server.middlewares.use((req, _res, next) => {
      if (req.url === '/now' || req.url === '/now/') req.url = '/now/index.html'
      next()
    })
  },
}

export default defineConfig({
  // User site (g-s01.github.io) is served from the domain root.
  base: '/',
  plugins: [react(), tailwindcss(), nowPage],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
})
