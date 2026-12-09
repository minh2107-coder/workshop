import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import { createAuth } from './server/auth.js'
import { openAccounts } from './server/accounts.js'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

function mountAuth(server) {
  const db = openAccounts()
  server.middlewares.use(createAuth(db))
  server.httpServer?.once('close', () => db.close())
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    { name: 'workshop-auth', configureServer: mountAuth, configurePreviewServer: mountAuth },
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
