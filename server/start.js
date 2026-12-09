import express from 'express'
import { fileURLToPath } from 'node:url'
import { openAccounts } from './accounts.js'
import { createAuth } from './auth.js'

const dist = fileURLToPath(new URL('../dist/', import.meta.url))
const app = express()
app.disable('x-powered-by')
app.set('trust proxy', 'loopback')
app.use(createAuth(openAccounts(), { secureCookies: true }))
app.use(express.static(dist))
app.get('/{*path}', (_req, res) => res.sendFile('index.html', { root: dist }))
const port = Number(process.env.PORT || 3000)
const server = app.listen(port, '127.0.0.1', () => console.log(`WebCraft: http://127.0.0.1:${server.address().port}`))
