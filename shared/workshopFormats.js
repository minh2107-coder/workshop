export const requestFormats = ['Offline tại Studio Q.1', 'Online Live Coding', 'Tự học qua Blueprint']

export function isSessionOpen(session) {
  return session.status !== 'cancelled' && (!session.startsAt || Date.parse(session.startsAt) > Date.now())
}

export function workshopFormatOptions(session) {
  const formats = sessionFormats(session)
  const offline = formats.find(format => /^offline/i.test(format)) || 'Offline Studio Q.1'
  const online = formats.find(format => /^online/i.test(format)) || 'Online Live Coding'
  return [offline, online, offline + ' & ' + online]
}

export function sessionFormats(session) {
  return (session?.format || '').split(' & ').map(format => format.trim()).filter(Boolean)
}
