import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import express from 'express'
import { projectRoutes } from './projects.js'
import { resources } from './resources.js'
import { rateLimit } from 'express-rate-limit'

const deriveKey = promisify(scrypt)
const cookieName = 'webcraft_session'
const lifetime = 7 * 24 * 60 * 60 * 1000
const hashToken = (token) => createHash('sha256').update(token).digest('hex')

function sessionHash(req) {
  const token = req.headers.cookie?.match(/(?:^|;\s*)webcraft_session=([a-f0-9]{64})(?:;|$)/)?.[1]
  return token ? hashToken(token) : ''
}

export function createAuth(accounts, { database, secureCookies = false } = {}) {
  const app = express()
  app.disable('x-powered-by')

  function currentUser(req) {
    return accounts.sessionUser(sessionHash(req))
  }

  function cookieOptions(req) {
    return { httpOnly: true, sameSite: 'lax', path: '/', secure: secureCookies || req.secure }
  }

  app.get('/admin', (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    const user = currentUser(req)
    if (user?.role === 'admin') return next()
    res.redirect(user ? '/' : '/login')
  })

  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store')
    if (['POST', 'PATCH', 'DELETE'].includes(req.method) && (!req.is('application/json') || req.get('Sec-Fetch-Site') === 'cross-site')) {
      return res.status(403).json({ message: 'Yêu cầu không hợp lệ.' })
    }
    next()
  }, projectRoutes(database, currentUser), express.json({ limit: '4kb' }))

  app.get('/api/session', (req, res) => res.json({ user: currentUser(req) }))
  app.get('/api/admin/session', (req, res) => {
    const user = currentUser(req)
    if (user?.role !== 'admin') return res.status(user ? 403 : 401).json({ user })
    res.json({ user })
  })

  const attempts = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 40,
    message: { message: 'Bạn đã thử nhiều lần. Vui lòng thử lại sau 15 phút.' },
  })
  app.post(['/api/signup', '/api/login'], attempts, async (req, res) => {
    const signup = req.path === '/api/signup'
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : ''
    const password = req.body?.password
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        typeof password !== 'string' || !password.length || password.length > 128) {
      return res.status(400).json({ message: 'Vui lòng kiểm tra email và mật khẩu.' })
    }
    if (signup && password.length < 12) {
      return res.status(400).json({ message: 'Mật khẩu cần ít nhất 12 ký tự.' })
    }

    const existing = signup ? null : accounts.findUser(email)
    const salt = existing?.salt ?? randomBytes(16).toString('hex')
    const key = await deriveKey(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 })
    if (!signup && (!['admin', 'client'].includes(existing?.role) || !/^[a-f0-9]{128}$/i.test(existing.password_hash) ||
        !timingSafeEqual(Buffer.from(existing.password_hash, 'hex'), key))) {
      return res.status(401).json({ message: 'Email hoặc mật khẩu chưa đúng.' })
    }

    const account = signup
      ? { email, role: 'client', salt, password_hash: key.toString('hex') }
      : existing
    const token = randomBytes(32).toString('hex')
    const issued = await accounts.startSession(account, signup, hashToken(token), sessionHash(req), Date.now() + lifetime)
    if (!issued) {
      return signup
        ? res.status(409).json({ message: 'Không thể tạo tài khoản với email này. Hãy thử đăng nhập.' })
        : res.status(401).json({ message: 'Tài khoản đã thay đổi. Vui lòng đăng nhập lại.' })
    }
    res.cookie(cookieName, token, { ...cookieOptions(req), maxAge: lifetime })
    res.status(signup ? 201 : 200).json({ user: { email, role: account.role } })
  })

  app.post('/api/logout', async (req, res) => {
    await accounts.revokeSession(sessionHash(req))
    res.clearCookie(cookieName, cookieOptions(req)).json({ user: null })
  })
  app.use('/api', resources(database, currentUser, cookieOptions))
  app.use('/api', (_req, res) => res.status(404).json({ message: 'Không tìm thấy API.' }))
  app.use((error, _req, res, _next) => {
    if (error.status === 400 || error.status === 413) return res.status(error.status).json({ message: 'Dữ liệu không hợp lệ.' })
    console.error('WebCraft authentication error:', error.code || error.name)
    res.status(500).json({ message: 'Chưa thể xử lý yêu cầu. Vui lòng thử lại.' })
  })
  return app
}
