import { createRouter } from 'vue-router'
import { authRequest, currentUser } from '@/auth'
import { loadCatalog } from '@/data/projects'
import AuthPage from '@/pages/AuthPage.vue'
import HomePage from '@/pages/HomePage.vue'
import CategoryPage from '@/pages/CategoryPage.vue'
import ProjectDetailPage from '@/pages/ProjectDetailPage.vue'
import WorkshopSpacePage from '@/pages/WorkshopSpacePage.vue'
import MyBookingsPage from '@/pages/MyBookingsPage.vue'
import AdminDashboardPage from '@/pages/AdminDashboardPage.vue'

export function createWorkshopRouter(history) {
  const router = createRouter({
    history,
    routes: [
      { path: '/', name: 'home', component: HomePage },
      { path: '/projects', name: 'category', component: CategoryPage },
      { path: '/projects/:projectId', name: 'detail', component: ProjectDetailPage, props: true },
      { path: '/workshop', name: 'workshop', component: WorkshopSpacePage },
      { path: '/login', name: 'login', component: AuthPage },
      { path: '/signup', name: 'signup', component: AuthPage, props: { signup: true } },
      { path: '/my-bookings', name: 'my-bookings', component: MyBookingsPage },
      { path: '/admin', name: 'admin', component: AdminDashboardPage },
      { path: '/:pathMatch(.*)*', redirect: '/' },
    ],
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) {
        const section = document.getElementById(to.hash.slice(1))
        if (section) return { el: section, top: 72 }
      }
      if (to.path !== from.path || to.hash !== from.hash) return { top: 0 }
    },
  })

  router.beforeEach(async (to, from) => {
    const authPage = to.name === 'login' || to.name === 'signup'
    if (to.name === 'admin') {
      try {
        await authRequest('admin/session')
      } catch (error) {
        return error.status === 401 ? '/login' : '/'
      }
    } else if (!from.matched.length || authPage) {
      try {
        await authRequest('session')
      } catch {
        currentUser.value = null
      }
      if (authPage && currentUser.value) return currentUser.value.role === 'admin' ? '/admin' : '/'
    }
    if (to.name === 'my-bookings' && currentUser.value?.role !== 'client') return currentUser.value ? '/' : '/login'
    if (!authPage) await loadCatalog(to.path !== from.path)
  })
  return router
}
