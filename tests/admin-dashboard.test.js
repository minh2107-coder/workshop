import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'

import { readFileSync } from 'node:fs'
const fixture = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'))

test('dashboard totals and workshop rows match the catalog', async (t) => {
  t.mock.method(globalThis, 'fetch', async (path) => {
    if (path !== '/api/admin/session') return Response.json(fixture[path.slice(5)])
    return Response.json({ user: { email: 'admin@example.test', role: 'admin' } })
  })
  const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
  t.after(() => vite.close())
  const { default: App } = await vite.ssrLoadModule('/src/App.vue')
  const { createWorkshopRouter } = await vite.ssrLoadModule('/src/router.js')
  const router = createWorkshopRouter(createMemoryHistory())
  const app = createSSRApp(App).use(router)
  await router.push('/admin')
  const { PROJECTS, WORKSHOP_SESSIONS } = await vite.ssrLoadModule('/src/data/projects.js')
  const html = await renderToString(app)
  assert.match(html, /href="\/"/)
  const header = html.split('</header>')[0]
  assert.ok(header.split('</nav>')[0].includes('href="/admin"'))
  assert.ok(header.split('class="nav-actions"')[1].includes('Đăng xuất'))
  assert.equal(html.split('Đăng xuất').length - 1, 1)
  const scheduled = WORKSHOP_SESSIONS.filter(s => s.status !== 'cancelled')
  const booked = scheduled.reduce((sum, session) => sum + session.takenSeats, 0)
  const seats = scheduled.reduce((sum, session) => sum + session.totalSeats, 0)

  assert.ok(html.includes('Tạo buổi học'))
  assert.ok(html.includes(`>${booked} chỗ</dd>`))
  assert.ok(html.includes(`>${seats - booked} chỗ</dd>`))
  assert.ok(html.includes(`>${PROJECTS.length} dự án</span>`))
  for (const { date } of WORKSHOP_SESSIONS) assert.ok(html.includes(date))
})
