import { createWorkshopServer } from './api.js'

const frontend = !process.argv.includes('--api')
const port = Number(frontend ? process.env.PORT || 3000 : process.env.WEBCRAFT_API_PORT || 3001)
const server = createWorkshopServer({ frontend })
server.listen(port, '127.0.0.1', () => {
  console.log(`WebCraft ${frontend ? 'Studio' : 'JSON Server'}: http://127.0.0.1:${server.address().port}`)
})
