import { randomUUID } from 'node:crypto'
import { readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Service } from 'json-server/lib/service.js'
import lockfile from 'proper-lockfile'

export const databaseFile = process.env.WEBCRAFT_USERS_FILE || fileURLToPath(new URL('../db.json', import.meta.url))
export const publicCollections = ['projects', 'categories', 'workshopSessions', 'mentors', 'tracks', 'faqs', 'testimonials']

export function matching(service, name, fields) {
  const where = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, { eq: value }]))
  return service.find(name, { where })
}

export function openDatabase(filename = databaseFile) {
  const file = realpathSync(filename)
  const snapshot = () => JSON.parse(readFileSync(file, 'utf8'))
  function load() {
    const data = snapshot()
    data.projectImages ??= []
    if (!Object.hasOwn(data, 'sessions')) {
      try {
        data.sessions = JSON.parse(readFileSync(file + '.sessions.json', 'utf8'))
      } catch (error) {
        if (error.code !== 'ENOENT') throw error
        data.sessions = {}
      }
    }
    return data
  }
  function read() {
    return new Service({ data: load() })
  }
  function catalog() {
    const data = snapshot()
    return Object.fromEntries(publicCollections.map(name => [name, data[name]]))
  }

  async function change(operation) {
    const release = await lockfile.lock(file, { retries: { retries: 12, minTimeout: 15, maxTimeout: 200 } })
    try {
      const data = load()
      let changed = false
      const service = new Service({ data, write() { changed = true } })
      const result = await operation(service)
      if (changed) {
        const temp = join(dirname(file), '.webcraft-' + randomUUID() + '.tmp')
        try {
          writeFileSync(temp, JSON.stringify(data, null, 2) + '\n', { flag: 'wx', mode: 0o600, flush: true })
          renameSync(temp, file)
        } finally {
          rmSync(temp, { force: true })
        }
      }
      return result
    } finally {
      await release()
    }
  }
  return { read, catalog, change }
}
