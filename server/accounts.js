import { matching, openDatabase } from './database.js'

export function openAccounts(database = openDatabase()) {
  const find = (service, email) => matching(service, 'users', { email })[0]
  const findUser = email => find(database.read(), email)

  const sessions = service => service.find('sessions', {})

  function sessionUser(hash) {
    if (!hash) return null
    const service = database.read()
    const session = sessions(service)[hash]
    if (!session || session.expires <= Date.now()) return null
    const user = find(service, session.email)
    if (!user || user.id !== session.userId || user.role !== session.role) return null
    return { email: user.email, role: user.role }
  }

  function startSession(account, signup, tokenHash, oldHash, expires) {
    return database.change(async service => {
      const existing = find(service, account.email)
      if (signup && existing) return false
      if (!signup && (!existing || existing.id !== account.id || existing.role !== account.role ||
          existing.salt !== account.salt || existing.password_hash !== account.password_hash)) return false

      const user = signup ? await service.create('users', account) : existing
      const active = sessions(service)
      for (const [hash, session] of Object.entries(active)) {
        if (hash === oldHash || session.expires <= Date.now()) delete active[hash]
      }
      active[tokenHash] = { userId: user.id, email: user.email, role: user.role, expires }
      await service.update('sessions', active)
      return true
    })
  }

  function revokeSession(hash) {
    if (!hash) return
    return database.change(async service => {
      const active = sessions(service)
      if (active[hash]) {
        delete active[hash]
        await service.update('sessions', active)
      }
    })
  }

  function grantAdmin(email) {
    return database.change(async service => {
      const user = find(service, email.trim().toLowerCase())
      if (!user) throw new Error('Chưa có tài khoản với email này.')
      const active = Object.fromEntries(Object.entries(sessions(service)).filter(([, s]) => s.userId !== user.id))
      await service.update('sessions', active)
      await service.patchById('users', user.id, { role: 'admin' })
    })
  }
  return { findUser, sessionUser, startSession, revokeSession, grantAdmin }
}
