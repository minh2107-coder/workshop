import { shallowRef } from 'vue'

export const currentUser = shallowRef(null)

export async function authRequest(path, body) {
  const options = body === undefined ? {} : {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }
  const response = await fetch(import.meta.env.BASE_URL + 'api/' + path, {
    ...options, credentials: 'same-origin', cache: 'no-store',
  })
  const data = await response.json()
  if (!response.ok) {
    if (response.status === 401 || response.status === 403) currentUser.value = data.user ?? null
    const error = new Error(data.message || 'Bạn không có quyền truy cập.')
    error.status = response.status
    throw error
  }
  currentUser.value = data.user
  if (body !== undefined) {
    try {
      localStorage.setItem('webcraft-session-change', String(Date.now()))
    } catch { /* Session cookies still work when local storage is unavailable. */ }
  }
  return data.user
}
