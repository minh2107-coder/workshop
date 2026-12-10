import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'

test('the header has one primary action for each account state', async (t) => {
  process.env.WEBCRAFT_DB = ':memory:'
  let user = null
  t.mock.method(globalThis, 'fetch', async () => Response.json({ user }))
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
    assert.ok(!header.includes('Đăng ký thực hành'))
    assert.equal(header.split('</nav>')[0].includes('href="/admin"'), role === 'admin')
    assert.ok(!actions.includes('href="/admin"'))
    assert.equal(html.includes('Giữ chỗ tham gia'), role === 'client')
  }
})
