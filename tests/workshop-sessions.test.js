import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { createWorkshopServer } from '../server/api.js'
import { openDatabase } from '../server/database.js'
import { isSessionOpen } from '../shared/workshopFormats.js'

test('admin schedule changes persist, respect held seats and cancel active bookings together', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'webcraft-schedule-'))
  const file = join(dir, 'db.json')
  const seed = JSON.parse(readFileSync(new URL('../db.json', import.meta.url), 'utf8'))
  const [project, other] = seed.projects
  const [mentor, substitute] = seed.mentors
  const offline = 'Offline Studio Q.1', online = 'Online Live Coding'
  seed.workshopSessions = [{ id: 'legacy', title: 'Lịch cũ', date: '14/12 · 09:00', projectId: project.id,
    mentorId: mentor.id, format: offline, takenSeats: 2, totalSeats: 4 }]
  seed.bookings = []
  writeFileSync(file, JSON.stringify(seed))
  const snapshot = () => JSON.parse(readFileSync(file, 'utf8'))
  const server = createWorkshopServer({ database: openDatabase(file) }).listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    rmSync(dir, { recursive: true, force: true })
  })
  const base = 'http://127.0.0.1:' + server.address().port + '/api/'
  const path = 'admin/workshop-sessions'
  function request(url, method = 'GET', body, cookie = '') {
    return fetch(base + url, { method, headers: { Cookie: cookie, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  }
  async function signIn(role) {
    const response = await request('login', 'POST', { email: role + '@gmail.com', password: '1234' })
    assert.equal(response.status, 200)
    return response.headers.get('set-cookie').split(';')[0]
  }
  const admin = await signIn('admin'), client = await signIn('client')
  const input = { title: 'Lab Vue', projectId: project.id, mentorId: mentor.id, format: offline + ' & ' + online,
    startsAt: '2098-03-01T09:00', endsAt: '2098-03-01T12:00', totalSeats: 3 }
  for (const [url, method] of [[path, 'POST'], [path + '/legacy', 'PATCH'], [path + '/legacy', 'DELETE']]) {
    assert.equal((await request(url, method, input)).status, 401)
    assert.equal((await request(url, method, input, client)).status, 403)
  }
  for (const invalid of [{ title: '' }, { projectId: 'unknown' }, { mentorId: 'unknown' }, { format: 'other' },
    { totalSeats: 0 }, { totalSeats: 2.5 }, { startsAt: '2098-02-31T09:00' }, { endsAt: input.startsAt }, { endsAt: '' }]) {
    assert.equal((await request(path, 'POST', { ...input, ...invalid }, admin)).status, 400)
  }
  const old = path + '/legacy'
  assert.equal((await request(old, 'PATCH', { revision: 0, totalSeats: 1 }, admin)).status, 409)
  const legacy = await request(old, 'PATCH', { revision: 0, totalSeats: 6 }, admin)
  assert.equal(legacy.status, 200)
  assert.equal((await legacy.json()).date, seed.workshopSessions[0].date)
  const created = await request(path, 'POST', { ...input, takenSeats: 3, status: 'cancelled' }, admin)
  assert.equal(created.status, 201)
  const session = await created.json()
  const item = path + '/' + session.id
  assert.equal(session.startsAt, input.startsAt + ':00+07:00')
  assert.equal(session.takenSeats, 0)
  assert.ok(isSessionOpen(session))
  const booking = { sessionId: session.id, projectId: project.id, name: 'Học viên', contact: 'demo@example.test', format: online, experience: 'Mới' }
  const booked = await request('bookings', 'POST', booking, client)
  assert.equal(booked.status, 201)
  const { id } = await booked.json()
  assert.equal((await request(item, 'PATCH', { revision: 1, format: offline }, admin)).status, 409)
  const changed = await request(item, 'PATCH', { revision: 1, projectId: other.id, mentorId: substitute.id,
    startsAt: '2098-03-02T08:00', endsAt: '2098-03-02T11:00', totalSeats: 2 }, admin)
  assert.equal(changed.status, 200)
  const updated = await changed.json()
  assert.equal(updated.mentor, substitute.name)
  assert.equal(updated.takenSeats, 1)
  assert.notEqual(updated.date, session.date)
  assert.equal(snapshot().bookings.find(b => b.id === id).projectId, other.id)
  assert.equal((await request(item, 'DELETE', { revision: 1 }, admin)).status, 409)
  assert.equal((await request('bookings', 'POST', { ...booking, projectId: other.id, sessionRevision: 1 }, client)).status, 409)
  assert.equal((await request(item, 'DELETE', { revision: 2 }, admin)).status, 200)
  const cancelled = snapshot().workshopSessions.find(s => s.id === session.id)
  assert.equal(cancelled.status, 'cancelled')
  assert.equal(cancelled.takenSeats, 0)
  assert.ok(!isSessionOpen(cancelled))
  assert.equal((await request(item, 'DELETE', { revision: 2 }, admin)).status, 200)
  assert.equal((await request(item, 'PATCH', { revision: 3, title: 'Khôi phục' }, admin)).status, 409)
  const [mine] = await (await request('bookings/mine', 'GET', undefined, client)).json()
  assert.equal(mine.status, 'cancelled')
  assert.equal(mine.cancelledBy, 'admin')
  assert.deepEqual(await (await request(item + '/bookings', 'GET', undefined, admin)).json(), [])
  assert.equal((await request('bookings', 'POST', { ...booking, projectId: other.id }, client)).status, 409)
  assert.equal((await request('bookings', 'POST', { ...booking, projectId: other.id, sessionId: '', kind: 'request' }, client)).status, 201)
})
