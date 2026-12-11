import { Router } from 'express'
import { matching } from './database.js'
import { sessionFormats, workshopFormatOptions } from '../shared/workshopFormats.js'

export function reject(status, message) {
  throw Object.assign(new Error(message), { status, bookingError: true })
}

function vietnamTime(value) {
  const match = typeof value === 'string' && /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})(?::00\+07:00)?$/.exec(value)
  if (!match) reject(400, 'Vui lòng nhập đủ ngày và giờ bắt đầu, kết thúc.')
  const local = match[1]
  const date = new Date(local + 'Z')
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 16) !== local) reject(400, 'Ngày giờ không hợp lệ.')
  return local + ':00+07:00'
}

function timeFields(input, previous) {
  if (previous && input.startsAt === undefined && input.endsAt === undefined) return {}
  const startsAt = vietnamTime(input.startsAt ?? previous?.startsAt)
  const endsAt = vietnamTime(input.endsAt ?? previous?.endsAt)
  if (endsAt <= startsAt) reject(400, 'Giờ kết thúc phải sau giờ bắt đầu.')
  const label = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', dateStyle: 'short', timeStyle: 'short' })
  return { startsAt, endsAt, date: label.formatRange(new Date(startsAt), new Date(endsAt)) }
}

export function workshopSessionRoutes(database, requireRole) {
  const router = Router()
  router.use((req, _res, next) => {
    requireRole(req, 'admin')
    next()
  })
  router.get('/:id/bookings', (req, res) => {
    const service = database.read()
    if (!service.findById('workshopSessions', req.params.id, {})) reject(404, 'Không tìm thấy buổi học.')
    const rows = matching(service, 'bookings', { sessionId: req.params.id }).filter(row => row.status !== 'cancelled')
    res.json(rows.map(({ id, name, contact, format }) => ({ id, name, contact, format })))
  })

  router.post('/', save)
  router.route('/:id').patch(save).delete(save)

  async function save(req, res) {
    const session = await database.change(async service => {
      requireRole(req, 'admin')
      const id = req.params.id
      const previous = id && service.findById('workshopSessions', id, {})
      if (id && !previous) reject(404, 'Không tìm thấy buổi học.')
      const input = req.body ?? {}
      const cancel = req.method === 'DELETE'
      if (previous?.status === 'cancelled') {
        if (cancel) return previous
        reject(409, 'Buổi học đã hủy.')
      }
      const revision = previous?.revision ?? 0
      if (id && input.revision !== revision) reject(409, 'Lịch vừa thay đổi. Mở lại buổi học để cập nhật.')
      const active = id ? matching(service, 'bookings', { sessionId: id }).filter(b => b.status !== 'cancelled') : []
      if (cancel) {
        for (const row of active) await service.patchById('bookings', row.id, { status: 'cancelled', cancelledBy: 'admin' })
        return service.patchById('workshopSessions', id, { status: 'cancelled', takenSeats: 0, revision: revision + 1 })
      }

      const data = { ...previous, ...input }
      const title = typeof data.title === 'string' ? data.title.trim() : ''
      if (!title || title.length > 160) reject(400, 'Tên buổi học cần từ 1 đến 160 ký tự.')
      const project = service.findById('projects', data.projectId, {})
      const mentor = service.findById('mentors', data.mentorId, {})
      if (!project || !mentor) reject(400, 'Hãy chọn dự án và mentor trong danh sách.')
      if (!Number.isSafeInteger(data.totalSeats) || data.totalSeats < 1) reject(400, 'Số chỗ phải là số nguyên dương.')
      if (data.totalSeats < Math.max(previous?.takenSeats ?? 0, active.length)) reject(409, 'Sức chứa không thể ít hơn số chỗ đã đặt.')
      if (!workshopFormatOptions(previous).includes(data.format)) reject(400, 'Hình thức học không hợp lệ.')
      const formats = sessionFormats(data)
      if (active.some(row => !formats.includes(row.format))) reject(409, 'Có học viên đã đăng ký hình thức bạn muốn bỏ.')
      const fields = {
        title, projectId: project.id, level: project.level, mentorId: mentor.id, mentor: mentor.name,
        format: data.format, totalSeats: data.totalSeats, ...timeFields(input, previous), revision: revision + 1,
      }
      if (!id) return service.create('workshopSessions', { ...fields, takenSeats: 0, status: 'scheduled' })
      if (project.id !== previous.projectId) {
        for (const row of active) await service.patchById('bookings', row.id, { projectId: project.id, projectTitle: project.title })
      }
      return service.patchById('workshopSessions', id, fields)
    })
    res.status(req.method === 'POST' ? 201 : 200).json(session)
  }
  return router
}
