export async function apiRequest(path, body, method = 'POST') {
  const options = body === undefined ? {} : {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }
  const response = await fetch(import.meta.env.BASE_URL + 'api/' + path, {
    ...options, credentials: 'same-origin', cache: 'no-store',
  })
  const data = await response.json().catch(() => null)
  if (!response.ok || data === null) {
    const error = new Error(data?.message || 'Chưa kết nối được API. Kiểm tra npm run api và thử lại.')
    error.status = response.status
    error.user = data?.user
    throw error
  }
  return data
}
