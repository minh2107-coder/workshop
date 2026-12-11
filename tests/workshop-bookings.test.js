import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { createWorkshopServer } from '../server/api.js'
import { openDatabase } from '../server/database.js'

test('bookings enforce ownership, formats and capacity, including concurrent booking and cancellation', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'workshop-bookings-'))
  const file = join(dir, 'db.json')
  const seed = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'))
  const projectId = seed.projects[0].id
  const session = { id: 'first', projectId, format: 'Offline & Online', takenSeats: 2, totalSeats: 3 }
  seed.workshopSessions = [session, { ...session, id: 'second', format: 'Online', takenSeats: 0 }]
  seed.bookings = [{ id: 'old', projectId, userId: seed.users.find(u => u.email === 'client@gmail.com').id }]
  writeFileSync(file, JSON.stringify(seed))
  const server = createWorkshopServer({ database: openDatabase(file) }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    rmSync(dir, { recursive: true, force: true })
  })
  const base = 'http://127.0.0.1:' + server.address().port + '/api/'
  function request(path, cookie = '', body, method = body ? 'POST' : 'GET') {
    return fetch(base + path, { method, headers: { Cookie: cookie, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  }
  async function signIn(email, signup = false) {
    const res = await request(signup ? 'signup' : 'login', '', { email, password: signup ? 'workshop-test-password' : '1234' })
    assert.equal(res.status, signup ? 201 : 200)
    return res.headers.get('set-cookie').split(';')[0]
  }
  const seats = () => JSON.parse(readFileSync(file, 'utf8')).workshopSessions.map(s => s.takenSeats)
  const alice = await signIn('client@gmail.com')
  const bob = await signIn('booking-test@example.test', true)
  const admin = await signIn('admin@gmail.com')
  const form = { sessionId: 'first', projectId, format: 'Online', name: 'Học viên', contact: 'learner@example.test', experience: 'Cơ bản' }
  const roster = 'admin/workshop-sessions/first/bookings'
  assert.equal((await request(roster)).status, 401)
  assert.equal((await request(roster, alice)).status, 403)
  assert.equal((await request('bookings/mine', admin)).status, 403)
  assert.equal((await request('bookings', admin, form)).status, 403)
  for (const changes of [{ projectId: 'wrong' }, { sessionId: '' }, { sessionId: 'missing' }, { format: 'other' }, { kind: 'request', sessionId: '' }]) {
    assert.equal((await request('bookings', alice, { ...form, ...changes })).status, 400)
  }
  const bookings = await Promise.all([alice, bob].map(cookie => request('bookings', cookie, form)))
  assert.deepEqual(bookings.map(r => r.status).sort(), [201, 409])
  const first = bookings.findIndex(r => r.status === 201)
  const winner = [alice, bob][first]
  const other = [bob, alice][first]
  const { id } = await bookings[first].json()
  const cancel = (id, cookie) => request('bookings/' + id, cookie, {}, 'DELETE')
  assert.deepEqual(seats(), [3, 0])
  assert.equal((await (await request('bookings/mine', winner)).json()).find(b => b.id === id).sessionId, 'first')
  assert.ok(!(await (await request('bookings/mine', other)).json()).some(b => b.id === id))
  assert.deepEqual((await (await request(roster, admin)).json()).map(b => b.id), [id])
  assert.equal((await cancel(id, other)).status, 404)
  assert.equal((await cancel(id, admin)).status, 403)
  assert.equal((await request('bookings', winner, { ...form, sessionId: 'second', format: 'Offline' })).status, 400)
  const secondForm = { ...form, sessionId: 'second' }
  const duplicates = await Promise.all([1, 2].map(() => request('bookings', winner, secondForm)))
  assert.deepEqual(duplicates.map(r => r.status).sort(), [201, 409])
  assert.deepEqual(seats(), [3, 1])
  assert.deepEqual((await Promise.all([cancel(id, winner), cancel(id, winner)])).map(r => r.status), [200, 200])
  assert.deepEqual(seats(), [2, 1])
  assert.deepEqual(await (await request(roster, admin)).json(), [])
  const mine = await (await request('bookings/mine', winner)).json()
  assert.equal(mine.find(b => b.id === id).status, 'cancelled')
  assert.equal((await request('bookings', winner, form)).status, 201)
  assert.equal((await cancel('old', alice)).status, 200)
  assert.deepEqual(seats(), [3, 1])
})
