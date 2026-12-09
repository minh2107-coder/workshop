import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test } from 'node:test'
import { openAccounts, grantAdmin } from '../server/accounts.js'
import { createAuth } from '../server/auth.js'

test('signup, role checks, login, promotion and logout use server sessions', async (t) => {
  const db = openAccounts(':memory:')
  const server = createAuth(db).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve))
    db.close()
  })
  const base = 'http://127.0.0.1:' + server.address().port
  const email = 'learner@example.test'
  const password = 'sample-test-passphrase'
  let cookie = ''
  function request(path, body) {
    return fetch(base + path, {
      method: body ? 'POST' : 'GET', redirect: 'manual',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: body && JSON.stringify(body),
    })
  }

  assert.equal((await request('/admin')).headers.get('location'), '/login')
  assert.equal((await request('/api/admin/session')).status, 401)
  assert.equal((await request('/api/signup', { email, password: 'short' })).status, 400)
  const signup = await request('/api/signup', { email, password, role: 'admin' })
  assert.equal(signup.status, 201)
  assert.deepEqual((await signup.json()).user, { email, role: 'client' })
  assert.match(signup.headers.get('set-cookie'), /HttpOnly/)
  cookie = signup.headers.get('set-cookie').split(';')[0]
  assert.equal((await request('/api/admin/session')).status, 403)
  assert.equal((await request('/admin')).headers.get('location'), '/')
  assert.equal((await request('/api/signup', { email: email.toUpperCase(), password })).status, 409)
  assert.equal((await request('/api/login', { email, password: 'wrong' })).status, 401)

  grantAdmin(db, email)
  assert.equal((await (await request('/api/session')).json()).user, null)
  const login = await request('/api/login', { email, password })
  assert.equal((await login.json()).user.role, 'admin')
  cookie = login.headers.get('set-cookie').split(';')[0]
  assert.equal((await request('/api/admin/session')).status, 200)
  await request('/api/logout', {})
  assert.equal((await request('/api/admin/session')).status, 401)
})
