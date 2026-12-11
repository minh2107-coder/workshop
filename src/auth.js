import { apiRequest } from './api'
import { shallowRef } from 'vue'

export const currentUser = shallowRef(null)

export async function authRequest(path, body) {
  let data
  try {
    data = await apiRequest(path, body)
  } catch (error) {
    if (error.status === 401 || error.status === 403) currentUser.value = error.user ?? null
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
