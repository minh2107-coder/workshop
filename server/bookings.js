import { Router } from 'express'
import { matching } from './database.js'
import { reject, workshopSessionRoutes } from './workshopSessions.js'
import { isSessionOpen, requestFormats, sessionFormats } from '../shared/workshopFormats.js'

const text = value => typeof value === 'string' ? value.trim() : ''

export function bookingRoutes(database, currentUser) {
  const router = Router()

  function requireRole(req, role) {
    const user = currentUser(req)
    if (!user) reject(401, 'Vui lòng đăng nhập.')
    if (user.role !== role) reject(403, 'Tài khoản không có quyền thực hiện thao tác này.')
    return user
  }

  function clientId(req, service) {
    const user = requireRole(req, 'client')
    const account = matching(service, 'users', { email: user.email, role: 'client' })[0]
    if (!account) reject(403, 'Tài khoản đã thay đổi. Vui lòng đăng nhập lại.')
    return account.id
  }

  router.get('/bookings/mine', (req, res) => {
    const service = database.read()
    res.json(matching(service, 'bookings', { userId: clientId(req, service) }).reverse())
  })

  router.use('/admin/workshop-sessions', workshopSessionRoutes(database, requireRole))

  router.post('/bookings', async (req, res) => {
    const booking = await database.change(async service => {
      const userId = clientId(req, service)
      const input = req.body ?? {}
      const name = text(input.name), contact = text(input.contact)
      const format = text(input.format), experience = text(input.experience)
      const projectId = text(input.projectId), sessionId = text(input.sessionId)
      const validContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^(0|\+84)\d{9,10}$/.test(contact.replace(/[\s.-]/g, ''))
      if (name.length < 2 || name.length > 80 || !validContact || contact.length > 120 || !experience || experience.length > 120) {
        reject(400, 'Vui lòng kiểm tra thông tin liên hệ và kinh nghiệm.')
      }
      const inquiry = input.kind === 'request'
      const session = sessionId && service.findById('workshopSessions', sessionId, {})
      if (inquiry) {
        if (sessionId || (projectId !== 'workshop-intro' && !service.findById('projects', projectId, {}))) reject(400, 'Đề tài tư vấn không hợp lệ.')
        if (matching(service, 'workshopSessions', { projectId }).some(isSessionOpen)) reject(400, 'Hãy chọn một buổi học của đề tài.')
      } else if (!session || !session.projectId || session.projectId !== projectId) {
        reject(400, 'Hãy chọn đúng buổi của đề tài thực hành.')
      }
      if (session && !isSessionOpen(session)) reject(409, 'Buổi này đã đóng đăng ký. Vui lòng chọn buổi khác.')
      if (session && input.sessionRevision !== undefined && input.sessionRevision !== (session.revision ?? 0)) {
        reject(409, 'Thông tin buổi học vừa thay đổi. Vui lòng kiểm tra lại lịch trước khi đăng ký.')
      }
      if (!(inquiry ? requestFormats : sessionFormats(session)).includes(format)) reject(400, 'Hình thức đã chọn không phù hợp.')
      const criteria = inquiry ? { userId, projectId } : { userId, sessionId }
      if (matching(service, 'bookings', criteria).some(row => row.status !== 'cancelled' && (!inquiry || !row.sessionId))) {
        reject(409, inquiry ? 'Bạn đã gửi yêu cầu tư vấn cho đề tài này.' : 'Bạn đã đăng ký buổi này.')
      }
      if (session) {
        if (session.takenSeats >= session.totalSeats) reject(409, 'Buổi học đã hết chỗ.')
        await service.patchById('workshopSessions', sessionId, { takenSeats: session.takenSeats + 1 })
      }
      return service.create('bookings', {
        userId, projectId, sessionId: sessionId || null, name, contact, format, experience,
        status: inquiry ? 'requested' : 'confirmed', createdAt: new Date().toISOString(),
      })
    })
    res.status(201).json({ id: booking.id })
  })

  router.delete('/bookings/:id', async (req, res) => {
    const result = await database.change(async service => {
      const userId = clientId(req, service)
      const booking = service.findById('bookings', req.params.id, {})
      if (!booking || booking.userId !== userId) reject(404, 'Không tìm thấy đăng ký của bạn.')
      if (booking.status === 'cancelled') return booking
      const session = booking.sessionId && service.findById('workshopSessions', booking.sessionId, {})
      if (session && session.takenSeats > 0) {
        await service.patchById('workshopSessions', session.id, { takenSeats: session.takenSeats - 1 })
      }
      return service.patchById('bookings', booking.id, { status: 'cancelled' })
    })
    res.json({ id: result.id, status: result.status, cancelledBy: result.cancelledBy })
  })

  router.use((error, _req, res, next) => {
    if (!error.bookingError) return next(error)
    res.status(error.status).json({ message: error.message })
  })
  return router
}
