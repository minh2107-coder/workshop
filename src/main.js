import { createApp } from 'vue'
import { createWebHistory } from 'vue-router'
import App from './App.vue'
import { authRequest } from './auth'
import { createWorkshopRouter } from './router'
import './assets/styles/main.css'

const router = createWorkshopRouter(createWebHistory(import.meta.env.BASE_URL))
const siteTitle = document.title
router.afterEach((to) => {
  const title = { 'my-bookings': 'Lịch của tôi', admin: 'Quản trị xưởng', login: 'Đăng nhập', signup: 'Tạo tài khoản' }[to.name]
  document.title = title ? title + ' | WebCraft Studio' : siteTitle
})

window.addEventListener('storage', async (event) => {
  if (event.key !== 'webcraft-session-change') return
  const user = await authRequest('session').catch(() => null)
  const page = router.currentRoute.value.name
  if ((page === 'admin' && user?.role !== 'admin') || (page === 'my-bookings' && user?.role !== 'client')) {
    await router.replace('/')
  }
})

createApp(App).use(router).mount('#app')
