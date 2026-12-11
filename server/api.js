import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { createApp as createJsonServer } from 'json-server/lib/app.js'
import { createAuth } from './auth.js'
import { openAccounts } from './accounts.js'
import { openDatabase, publicCollections } from './database.js'

export function createWorkshopServer({ database = openDatabase(), frontend = false } = {}) {
  const catalog = createJsonServer({ get data() { return database.catalog() } })
  const app = express()
  app.disable('x-powered-by')
  app.set('trust proxy', 'loopback')
  app.use(createAuth(openAccounts(database), { database, secureCookies: frontend || process.env.NODE_ENV === 'production' }))
  if (frontend) {
    const dist = fileURLToPath(new URL('../dist/', import.meta.url))
    app.use(express.static(dist))
    app.get('/{*path}', (_req, res) => res.sendFile('index.html', { root: dist }))
  } else {
    app.get('/', (_req, res) => res.json(publicCollections.map(name => '/' + name)))
  }

  return createServer((req, res) => {
    const path = req.url.split('?')[0]
    const apiPath = path.startsWith('/api/')
    const resource = (apiPath ? path.slice(5) : path.slice(1)).split('/')[0]
    if ((apiPath || !frontend) && publicCollections.includes(resource) && ['GET', 'HEAD'].includes(req.method)) {
      if (apiPath) req.url = req.url.slice(4)
      return catalog.handler(req, res)
    }
    return app(req, res)
  })
}
