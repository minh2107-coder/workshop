import { fileURLToPath, URL } from 'node:url'
import { basename } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const database = basename(process.env.WEBCRAFT_USERS_FILE || 'db.json')
const privateFiles = ['db.json', database, '*.sessions.json', '.webcraft-*.tmp']

export default defineConfig({
  plugins: [vue(), vueDevTools()],
  server: {
    proxy: { '/api': 'http://127.0.0.1:' + (process.env.WEBCRAFT_API_PORT || 3001) },
    watch: { ignored: privateFiles.map(name => '**/' + name).concat('**/*.lock/**') },
    fs: {
      deny: [
        '.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**',
        ...privateFiles,
      ],
    },
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
