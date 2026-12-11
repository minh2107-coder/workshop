import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { openAccounts } from '../server/accounts.js'
import { createWorkshopServer } from '../server/api.js'
import { openDatabase } from '../server/database.js'

test('signup, role checks, login, promotion and logout use server sessions', async (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'webcraft-users-'))
  const file = join(dir, 'db.json')
  const fixture = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'))
  if (!fixture.projects.length) fixture.projects.push({ id: 'sample-project' })
  fixture.savedProjects = []
  fixture.bookings = []
  writeFileSync(file, JSON.stringify(fixture))
  const readCatalog = () => JSON.parse(readFileSync(file, 'utf8'))
  const initial = { projectImages: [], ...readCatalog() }
  const database = openDatabase(file)
  const accounts = openAccounts(database)
  const server = createWorkshopServer({ database }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve))
    rmSync(dir, { recursive: true, force: true })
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
  for (const role of ['admin', 'client']) {
    const sampleEmail = role + '@gmail.com'
    const login = await request('/api/login', { email: sampleEmail, password: '1234' })
    assert.equal(login.status, 200)
    assert.deepEqual((await login.json()).user, { email: sampleEmail, role })
    cookie = login.headers.get('set-cookie').split(';')[0]
    assert.equal((await request('/api/admin/session')).status, role === 'admin' ? 200 : 403)
    await request('/api/logout', {})
  }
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

  const { users, sessions, ...catalog } = readCatalog()
  const { users: initialUsers, sessions: initialSessions, ...initialCatalog } = initial
  assert.deepEqual(catalog, initialCatalog)
  assert.deepEqual(users.slice(0, initialUsers.length), initialUsers)
  const saved = openAccounts(openDatabase(file)).findUser(email)
  assert.equal(saved.role, 'client')
  assert.match(saved.password_hash, /^[a-f\d]{128}$/)
  assert.ok(!Object.hasOwn(saved, 'password'))

  await accounts.grantAdmin(email)
  assert.equal((await (await request('/api/session')).json()).user, null)
  const login = await request('/api/login', { email, password })
  assert.equal((await login.json()).user.role, 'admin')
  cookie = login.headers.get('set-cookie').split(';')[0]
  assert.equal((await request('/api/admin/session')).status, 200)
  await request('/api/logout', {})
  assert.equal((await request('/api/admin/session')).status, 401)

  const emails = ['first@example.test', 'second@example.test', 'first@example.test']
  const results = await Promise.all(emails.map(email => request('/api/signup', { email, password })))
  assert.deepEqual(results.map(r => r.status).sort(), [201, 201, 409])
  assert.equal(readCatalog().users.length, initialUsers.length + 3)
  const projectId = initial.projects[0].id
  for (const name of ['projects', 'categories', 'mentors', 'workshopSessions', 'tracks', 'faqs', 'testimonials']) {
    assert.deepEqual(await (await request('/api/' + name)).json(), initial[name])
  }
  assert.deepEqual(await (await request('/projects/' + projectId)).json(), initial.projects[0])
  for (const name of ['users', 'sessions', 'bookings', 'newsletterSubscriptions']) {
    assert.equal((await request('/api/' + name)).status, 404)
    assert.equal((await request('/' + name)).status, 404)
  }
  const booking = { kind: 'request', projectId: 'workshop-intro', format: 'Online Live Coding', name: 'Test User', contact: 'test@example.test', experience: 'Mới học' }
  cookie = ''
  assert.equal((await request('/api/bookings', booking)).status, 401)
  const guest = await request('/api/savedProjects')
  cookie = guest.headers.get('set-cookie').split(';')[0]
  assert.equal((await request('/api/savedProjects', { projectId, saved: true })).status, 200)
  assert.deepEqual(await (await request('/api/savedProjects')).json(), [projectId])
  const signedIn = await request('/api/login', { email: 'client@gmail.com', password: '1234' })
  cookie = signedIn.headers.get('set-cookie').split(';')[0]
  assert.deepEqual(await (await request('/api/savedProjects')).json(), [])
  for (const saved of [true, true, false]) {
    await request('/api/savedProjects', { projectId, saved })
    assert.deepEqual(await (await request('/api/savedProjects')).json(), saved ? [projectId] : [])
  }
  assert.equal((await request('/api/bookings', { ...booking, contact: 'bad' })).status, 400)
  assert.equal((await request('/api/bookings', booking)).status, 201)
  assert.equal(readCatalog().bookings.at(-1).userId, initial.users.find(user => user.email === 'client@gmail.com').id)
  for (let i = 0; i < 2; i++) await request('/api/newsletterSubscriptions', { email: 'Newsletter@Example.test' })
  assert.equal(readCatalog().newsletterSubscriptions.filter(row => row.email === 'newsletter@example.test').length, 1)
})
