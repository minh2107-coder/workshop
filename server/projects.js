import express from 'express'
import { existsSync } from 'node:fs'
import { matching } from './database.js'

const maxImages = 12
const imagePath = '/api/project-images/'
const levels = ['Cơ bản', 'Trung cấp', 'Nâng cao']

function fail(message, status = 400) {
  throw Object.assign(new Error(message), { status, projectError: true })
}

function text(value, name, max = 250, required = false) {
  if (value == null) value = ''
  if (typeof value !== 'string' || value.length > max || (required && !value.trim())) {
    fail('Vui lòng kiểm tra ' + name + '.')
  }
  return value.trim()
}

function link(value, name, required = false) {
  const href = text(value, name, 2048, required)
  if (!href) return ''
  if (!URL.canParse(href)) fail(name + ' cần là liên kết HTTPS hợp lệ.')
  const url = new URL(href)
  if (url.protocol !== 'https:' || url.username || url.password) fail(name + ' cần dùng HTTPS.')
  return href
}

function lines(value, name) {
  if (!Array.isArray(value) || value.length > 60) fail('Danh sách ' + name + ' không hợp lệ.')
  return value.map(line => text(line, name, 600, true))
}

async function imageSrc(service, value) {
  if (typeof value !== 'string') fail('Hãy chọn ảnh hoặc nhập URL ảnh.')
  if (value.startsWith('data:image/webp;base64,')) {
    const content = value.slice(23)
    if (content.length > 1400000 || !/^[A-Za-z0-9+/]+={0,2}$/.test(content)) fail('Ảnh WebP vượt giới hạn hoặc sai định dạng.')
    const bytes = Buffer.from(content, 'base64')
    if (bytes.length < 20 || bytes.toString('ascii', 0, 4) !== 'RIFF' || bytes.readUInt32LE(4) !== bytes.length - 8 ||
        bytes.toString('ascii', 8, 12) !== 'WEBP' || !['VP8 ', 'VP8L', 'VP8X'].includes(bytes.toString('ascii', 12, 16))) {
      fail('Dữ liệu ảnh WebP không hợp lệ.')
    }
    const image = await service.create('projectImages', { content })
    return imagePath + image.id
  }
  if (value.startsWith(imagePath)) {
    if (!service.findById('projectImages', value.slice(imagePath.length), {})) fail('Ảnh đã tải lên không còn tồn tại.')
    return value
  }
  if (/^\/images\/(?:[\w-]+\/)*[\w-]+\.(?:webp|png|jpe?g|svg)$/i.test(value) &&
      existsSync(new URL('../public' + value, import.meta.url))) return value
  return link(value, 'Địa chỉ ảnh', true)
}

async function projectFields(service, input, previous) {
  const title = text(input.title, 'tên dự án', 160, true)
  const category = matching(service, 'categories', { name: input.category })[0]
  const mentor = service.findById('mentors', input.mentorId, {})
  if (!category || !mentor || !levels.includes(input.level)) fail('Chọn chủ đề, mentor và cấp độ trong danh sách.')
  const hours = input.durationHours
  if (!Number.isFinite(hours) || hours <= 0 || hours > 10000) fail('Thời lượng phải là số giờ lớn hơn 0 và tối đa 10.000.')
  const gallery = []
  if (!Array.isArray(input.gallery) || !input.gallery.length || input.gallery.length > maxImages ||
      !Number.isInteger(input.coverIndex) || !input.gallery[input.coverIndex]) fail('Chọn từ 1 đến 12 ảnh và đánh dấu một ảnh bìa.')
  const sources = new Set()
  for (const slide of input.gallery) {
    if (!slide || sources.has(slide.src)) fail('Mỗi ảnh trong thư viện phải khác nhau.')
    sources.add(slide.src)
    gallery.push({
      label: text(slide.label, 'chú thích ảnh', 180, true),
      src: await imageSrc(service, slide.src),
      sourceUrl: link(slide.sourceUrl, 'Nguồn ảnh'),
    })
  }
  const techStack = text(input.techStack, 'công nghệ', 250, true)
  return {
    title, category: category.name, categoryId: category.id, level: input.level,
    mentorId: mentor.id, mentor: previous?.mentorId === mentor.id ? previous.mentor :
      { name: mentor.name, initials: mentor.initials, role: mentor.role, experience: mentor.bio },
    durationHours: hours, duration: previous?.durationHours === hours ? previous.duration : hours + ' giờ thực hành',
    techStack, tags: lines(input.tags, 'thẻ công nghệ'), shortDesc: text(input.shortDesc, 'mô tả ngắn', 800, true),
    overview: text(input.overview, 'nội dung tổng quan', 6000), highlights: lines(input.highlights, 'kỹ năng'),
    checklist: lines(input.checklist, 'checklist'), codeSnippet: text(input.codeSnippet, 'mã gợi ý', 12000),
    projectUrl: link(input.projectUrl, 'Website dự án', true), repositoryUrl: link(input.repositoryUrl, 'Mã nguồn'),
    gallery, image: gallery[input.coverIndex].src, screensCount: gallery.length + ' ảnh giao diện',
    revision: (previous?.revision ?? 0) + 1,
  }
}

async function removeUnusedImages(service, previous) {
  const candidates = previous.gallery.map(slide => slide.src).filter(src => src.startsWith(imagePath))
  if (!candidates.length) return
  const used = new Set(service.find('projects', { where: {} }).flatMap(p => [p.image, ...p.gallery.map(slide => slide.src)]))
  for (const src of candidates) {
    if (!used.has(src)) await service.destroyById('projectImages', src.slice(imagePath.length))
  }
}

export function projectRoutes(database, currentUser) {
  const router = express.Router()
  router.get('/project-images/:id', (req, res) => {
    const image = database.read().findById('projectImages', req.params.id, {})
    if (!image) return res.sendStatus(404)
    res.set({ 'Content-Type': 'image/webp', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=31536000, immutable' })
    res.send(Buffer.from(image.content, 'base64'))
  })
  router.use('/admin/projects', (req, res, next) => {
    const user = currentUser(req)
    if (user?.role !== 'admin') return res.status(user ? 403 : 401).json({ message: 'Cần tài khoản admin để quản lý dự án.' })
    next()
  }, express.json({ limit: '17mb' }))

  router.post('/admin/projects', async (req, res) => {
    const project = await database.change(async service => {
      const fields = await projectFields(service, req.body ?? {})
      return service.create('projects', { ...fields, isNew: true, isPopular: false, views: 0, viewsText: '0',
        badgeText: 'Dự án mới', breakpoints: 'Desktop · Tablet · Mobile', format: 'Thực hành tại xưởng' })
    })
    res.status(201).json(project)
  })
  router.route('/admin/projects/:id')
    .patch(modify)
    .delete(modify)

  async function modify(req, res) {
    const result = await database.change(async service => {
      const id = req.params.id
      const previous = service.findById('projects', id, {})
      if (!previous) fail('Dự án đã được xóa.', 404)
      if (req.body?.revision !== (previous.revision ?? 0)) fail('Dự án vừa được cập nhật. Tải lại trang để dùng phiên bản mới.', 409)
      let project
      if (req.method === 'DELETE') {
        for (const booking of matching(service, 'bookings', { projectId: id })) {
          await service.patchById('bookings', booking.id, { projectTitle: previous.title })
        }
        for (const bookmark of matching(service, 'savedProjects', { projectId: id })) {
          await service.destroyById('savedProjects', bookmark.id)
        }
        await service.destroyById('projects', id)
      } else {
        const gallery = req.body.gallery ?? previous.gallery
        const defaultCover = Array.isArray(gallery) ? Math.max(0, gallery.findIndex(slide => slide?.src === previous.image)) : 0
        const fields = await projectFields(service, { ...previous, coverIndex: defaultCover, ...req.body }, previous)
        project = await service.patchById('projects', id, fields)
      }
      await removeUnusedImages(service, previous)
      return project ?? { id }
    })
    res.json(result)
  }
  router.use((error, _req, res, next) => {
    if (error.projectError) return res.status(error.status).json({ message: error.message })
    if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Bộ ảnh quá lớn. Hãy giảm số lượng hoặc kích thước ảnh.' })
    next(error)
  })
  return router
}
