import { isSessionOpen } from '../../shared/workshopFormats.js'
import { computed, reactive, ref, shallowReactive } from 'vue'
import { apiRequest } from '@/api'

export const PROJECTS = shallowReactive([])
export let PROJECT_CATEGORIES = []
export const WORKSHOP_SESSIONS = reactive([])
export const openWorkshopSessions = computed(() => WORKSHOP_SESSIONS.filter(isSessionOpen)
  .sort((a, b) => (a.startsAt || '9999').localeCompare(b.startsAt || '9999')))
export let WORKSHOP_MENTORS = []
export let WORKSHOP_TRACKS = []
export let WORKSHOP_FAQS = []
export let TESTIMONIALS = []
export const catalogError = ref('')
let loaded = false
let pending

export function loadCatalog(refresh = false) {
  if (loaded && !refresh && !catalogError.value) return
  if (pending) return pending
  const names = ['projects', 'workshopSessions']
  if (!loaded) names.push('categories', 'mentors', 'tracks', 'faqs', 'testimonials')
  pending = Promise.all(names.map(name => apiRequest(name))).then(collections => {
    if (!collections.every(Array.isArray)) throw new Error('Dữ liệu danh mục không hợp lệ.')
    const [projects, sessions, categories, mentors, tracks, faqs, testimonials] = collections
    PROJECTS.splice(0, PROJECTS.length, ...projects)
    WORKSHOP_SESSIONS.splice(0, WORKSHOP_SESSIONS.length, ...sessions)
    if (!loaded) {
      PROJECT_CATEGORIES = ['Tất cả dự án', ...categories.map(category => category.name)]
      WORKSHOP_MENTORS = mentors
      WORKSHOP_TRACKS = tracks
      WORKSHOP_FAQS = faqs
      TESTIMONIALS = testimonials
    }
    loaded = true
    catalogError.value = ''
  }).catch(() => {
    catalogError.value = 'Chưa tải được dữ liệu xưởng. Kiểm tra npm run api rồi thử lại.'
  }).finally(() => { pending = undefined })
  return pending
}
