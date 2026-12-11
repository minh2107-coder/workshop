import assert from 'node:assert/strict'
import { once } from 'node:events'
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { createWorkshopServer } from '../server/api.js'
import { openDatabase } from '../server/database.js'

test('only admins can persist project changes, uploaded covers and galleries', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'workshop-projects-'))
  const file = join(dir, 'db.json')
  copyFileSync(new URL('../db.json', import.meta.url), file)
  const database = openDatabase(file)
  const server = createWorkshopServer({ database }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    rmSync(dir, { recursive: true, force: true })
  })
  const base = 'http://127.0.0.1:' + server.address().port
  function request(path, method = 'GET', body, cookie = '') {
    return fetch(base + path, { method, headers: { 'Content-Type': 'application/json', Cookie: cookie }, body: JSON.stringify(body) })
  }
  async function login(email) {
    const res = await request('/api/login', 'POST', { email, password: '1234' })
    assert.equal(res.status, 200)
    return res.headers.get('set-cookie').split(';')[0]
  }

  const admin = await login('admin@gmail.com')
  const client = await login('client@gmail.com')
  const path = '/api/admin/projects'
  for (const [route, method] of [[path, 'POST'], [path + '/example', 'PATCH'], [path + '/example', 'DELETE']]) {
    assert.equal((await request(route, method, {})).status, 401)
    assert.equal((await request(route, method, {}, client)).status, 403)
  }

  const seed = JSON.parse(readFileSync(file, 'utf8'))
  const bytes = readFileSync(new URL('../public/images/projects/vendure/laptop.webp', import.meta.url))
  const photo = { src: 'data:image/webp;base64,' + bytes.toString('base64'), label: 'Laptop', sourceUrl: '' }
  const initial = {
    title: 'Ảnh thử nghiệm', category: seed.categories[0].name, mentorId: seed.mentors[0].id,
    projectUrl: 'https://example.test', shortDesc: 'Mô tả', techStack: 'Vue', tags: ['Vue'],
    level: 'Cơ bản', durationHours: 2, highlights: [], checklist: [], coverIndex: 0,
    gallery: [photo, { src: '/images/projects/vendure/home.webp', label: 'Trang chủ' }],
  }
  const created = await request(path, 'POST', initial, admin)
  assert.equal(created.status, 201)
  const project = await created.json()
  const idPath = path + '/' + project.id
  assert.equal(project.image, project.gallery[0].src)
  assert.match(project.image, /^\/api\/project-images\//)
  assert.deepEqual(Buffer.from(await (await request(project.image)).arrayBuffer()), bytes)
  assert.equal(openDatabase(file).read().findById('projects', project.id, {}).image, project.image)
  const mediaCount = () => JSON.parse(readFileSync(file, 'utf8')).projectImages.length
  const before = mediaCount()
  const invalid = await request(idPath, 'PATCH', { revision: 1, gallery: [photo, { src: 'missing', label: 'X' }] }, admin)
  assert.equal(invalid.status, 400)
  assert.equal(mediaCount(), before)
  const edited = await request(idPath, 'PATCH', { revision: 1, title: 'Tên mới', coverIndex: 1 }, admin)
  assert.equal(edited.status, 200)
  assert.equal((await edited.json()).image, project.gallery[1].src)
  assert.equal((await request(idPath, 'DELETE', { revision: 1 }, admin)).status, 409)
  const publicData = await (await request('/api/projects/' + project.id)).json()
  assert.equal(publicData.title, 'Tên mới')
  assert.equal(publicData.revision, 2)

  await database.change(async svc => {
    for (const table of ['savedProjects', 'bookings', 'workshopSessions']) {
      await svc.create(table, { projectId: project.id, title: 'Ví dụ' })
    }
  })
  assert.equal((await request(idPath, 'DELETE', { revision: 2 }, admin)).status, 200)
  const saved = JSON.parse(readFileSync(file, 'utf8'))
  assert.ok(!saved.projects.some(item => item.id === project.id))
  assert.equal(saved.bookings.at(-1).projectTitle, 'Tên mới')
  assert.equal(saved.workshopSessions.at(-1).projectId, null)
  assert.equal(saved.savedProjects.length, seed.savedProjects.length)
  assert.equal((await request(project.image)).status, 404)
  assert.equal((await request('/api/projects/' + project.id)).status, 404)
})
