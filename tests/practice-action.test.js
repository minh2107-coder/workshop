import assert from 'node:assert/strict'
import { isSessionOpen } from '../shared/workshopFormats.js'
import { test } from 'node:test'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'

import { readFileSync } from 'node:fs'
const fixture = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'))

test('the header has one primary action for each account state', async (t) => {
  let user = null
  t.mock.method(globalThis, 'fetch', async path => Response.json(path === '/api/session' ? { user } : fixture[path.slice(5)]))
  const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  t.after(() => vite.close())
  const { default: App } = await vite.ssrLoadModule('/src/App.vue')
  const { createWorkshopRouter } = await vite.ssrLoadModule('/src/router.js')

  for (const role of [null, 'client', 'admin']) {
    user = role && { email: 'tester@example.test', role }
    const router = createWorkshopRouter(createMemoryHistory())
    const app = createSSRApp(App).use(router)
    await router.push('/')
    const html = await renderToString(app)
    const header = html.split('</header>')[0]
    const actions = header.split('class="nav-actions"')[1]
    assert.ok(actions.includes(role ? 'Đăng xuất' : 'Đăng nhập'))
    assert.equal((header.match(/Đăng xuất/g) || []).length, role ? 1 : 0)
    assert.equal((header.match(/href="\/login"/g) || []).length, role ? 0 : 1)
    assert.ok(!header.includes('Đăng ký'))
    assert.ok(!header.includes('href="/signup"'))
    assert.equal(header.split('</nav>')[0].includes('href="/admin"'), role === 'admin')
    assert.ok(!actions.includes('href="/admin"'))
    assert.ok(!html.split('</header>')[1].includes('href="/admin"'))
    assert.equal(header.includes('href="/my-bookings"'), role === 'client')
    assert.equal(html.includes('Giữ chỗ tham gia'), role === 'client' && fixture.workshopSessions.some(s => isSessionOpen(s) && s.projectId && s.takenSeats < s.totalSeats))
    await router.push('/my-bookings')
    assert.equal(router.currentRoute.value.path, role === 'client' ? '/my-bookings' : role ? '/' : '/login')
  }
})
