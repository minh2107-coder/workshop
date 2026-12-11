import { createHash, randomBytes } from 'node:crypto'
import { matching } from './database.js'
import { Router } from 'express'
import { bookingRoutes } from './bookings.js'

const text = value => typeof value === 'string' ? value.trim() : ''
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function resources(database, currentUser, cookieOptions) {
  const router = Router()
  function owner(req, res) {
    const user = currentUser(req)
    if (user) return { userId: matching(database.read(), 'users', { email: user.email })[0].id }
    let token = req.headers.cookie?.match(/(?:^|;\s*)webcraft_guest=([a-f0-9]{64})(?:;|$)/)?.[1]
    if (!token) {
      token = randomBytes(32).toString('hex')
      res.cookie('webcraft_guest', token, { ...cookieOptions(req), maxAge: 365 * 86400000 })
    }
    return { guestId: createHash('sha256').update(token).digest('hex') }
  }

  router.get('/savedProjects', (req, res) => {
    const saved = matching(database.read(), 'savedProjects', owner(req, res))
    res.json(saved.map(row => row.projectId))
  })
  router.post('/savedProjects', async (req, res) => {
    const { projectId, saved } = req.body ?? {}
    if (typeof projectId !== 'string' || typeof saved !== 'boolean') {
      return res.status(400).json({ message: 'Dữ liệu dự án đã lưu không hợp lệ.' })
    }
    const identity = owner(req, res)
    const ok = await database.change(async service => {
      if (saved && !service.findById('projects', projectId, {})) return false
      const entry = matching(service, 'savedProjects', { ...identity, projectId })[0]
      if (saved && !entry) await service.create('savedProjects', { ...identity, projectId })
      if (!saved && entry) await service.destroyById('savedProjects', entry.id)
      return true
    })
    if (!ok) return res.status(404).json({ message: 'Không tìm thấy dự án.' })
    res.json({ projectId, saved })
  })
  router.use(bookingRoutes(database, currentUser))
  router.post('/newsletterSubscriptions', async (req, res) => {
    const email = text(req.body?.email).toLowerCase()
    if (!emailPattern.test(email) || email.length > 254) return res.status(400).json({ message: 'Email không hợp lệ.' })
    await database.change(async service => {
      if (!matching(service, 'newsletterSubscriptions', { email }).length) {
        await service.create('newsletterSubscriptions', { email })
      }
    })
    res.json({ subscribed: true })
  })
  return router
}
