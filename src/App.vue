<template>
  <main v-if="catalogError && !['login', 'signup'].includes($route.name)" class="container page-section">
    <p role="alert">{{ catalogError }}</p>
    <button type="button" class="btn btn-outline" @click="loadCatalog">Thử lại</button>
  </main>
  <RouterView v-else-if="$route.name === 'admin'" :theme="theme" @toggle-theme="toggleTheme" />
  <RouterView v-else-if="$route.name === 'login' || $route.name === 'signup'" :key="$route.name" />
  <div v-else-if="$route.matched.length" class="workshop-app">
    <a class="skip-link" href="#main-content">Bỏ qua điều hướng</a>
    <NavbarTop :theme="theme" @toggle-theme="toggleTheme" />

    <main id="main-content">
      <RouterView
        :key="$route.name === 'my-bookings' ? (currentUser?.email + bookingRevision) : undefined"
        :saved-ids="['workshop', 'my-bookings'].includes($route.name) ? undefined : savedIds"
        @open-booking="openBookingModal"
        @toggle-save="toggleSave"
        @notify="showToast"
      />
    </main>

    <AppFooter @open-booking="openBookingModal" @notify="showToast" />

    <BookingModal
      v-if="currentUser?.role === 'client'"
      :key="currentUser.email"
      :open="bookingOpen"
      :initial="bookingSelection"
      @close="bookingOpen = false"
      @submitted="onBookingSubmitted"
    />

    <div v-if="toastMessage" class="toast-banner" role="status" aria-live="polite">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#34d399" stroke-width="2.4" style="flex-shrink: 0">
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span>{{ toastMessage }}</span>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { apiRequest } from '@/api'
import { loadCatalog, catalogError, PROJECTS } from '@/data/projects'
import { currentUser } from '@/auth'
import NavbarTop from '@/components/NavbarTop.vue'
import AppFooter from '@/components/AppFooter.vue'
import BookingModal from '@/components/BookingModal.vue'

const theme = ref('light')
const savedIds = ref([])
const bookingOpen = ref(false)
const bookingSelection = ref({})
const bookingRevision = ref(0)
const toastMessage = ref('')
let toastTimer = null

watch(() => PROJECTS.map(project => project.id), ids => {
  savedIds.value = savedIds.value.filter(id => ids.includes(id))
})

const route = useRoute()
watch([() => route.path, currentUser], () => { bookingOpen.value = false })

function applyTheme(nextTheme) {
  theme.value = nextTheme
  document.documentElement.setAttribute('data-theme', nextTheme)
  try {
    localStorage.setItem('webcraft-theme', nextTheme)
  } catch {
    // Ignore storage quota / private mode restrictions
  }
}

function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
}

function openBookingModal(projectId = '', sessionId = '', format = '') {
  bookingSelection.value = { projectId, sessionId, format }
  bookingOpen.value = true
}

let savedRevision = 0
let savedReady = false
const savingProjects = new Set()

async function loadSaved() {
  const revision = ++savedRevision
  savedReady = false
  savedIds.value = []
  try {
    const ids = await apiRequest('savedProjects')
    if (revision !== savedRevision) return
    if (!currentUser.value) {
      let legacy
      try { legacy = JSON.parse(localStorage.getItem('webcraft-saved')) } catch { /* Storage is optional. */ }
      if (Array.isArray(legacy)) {
        for (const projectId of new Set(legacy.filter(id => typeof id === 'string' && !ids.includes(id)))) {
          if (revision !== savedRevision) return
          try {
            await apiRequest('savedProjects', { projectId, saved: true })
            ids.push(projectId)
          } catch (error) {
            if (error.status !== 404) throw error
          }
        }
        if (revision === savedRevision) localStorage.removeItem('webcraft-saved')
      }
    }
    if (revision === savedRevision) {
      savedIds.value = ids
      savedReady = true
    }
  } catch (error) {
    if (revision === savedRevision) showToast(error.message)
  }
}

async function toggleSave(projectId) {
  if (savingProjects.has(projectId)) return
  savingProjects.add(projectId)
  try {
    if (!savedReady) await loadSaved()
    if (!savedReady) return
    const revision = savedRevision
    const saved = !savedIds.value.includes(projectId)
    await apiRequest('savedProjects', { projectId, saved })
    if (revision !== savedRevision) return
    savedIds.value = saved ? [...savedIds.value, projectId] : savedIds.value.filter(id => id !== projectId)
    showToast(saved ? 'Đã lưu vào danh sách thực hành của bạn' : 'Đã bỏ khỏi danh sách thực hành')
  } catch (error) {
    showToast(error.message)
  } finally {
    savingProjects.delete(projectId)
  }
}

function onBookingSubmitted(message) {
  bookingRevision.value++
  showToast(message)
  loadCatalog(true)
}

function showToast(msg) {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 3200)
}

onMounted(() => {
  watch(() => currentUser.value?.email, loadSaved, { immediate: true })
  try {
    const storedTheme = localStorage.getItem('webcraft-theme')
    if (storedTheme === 'dark' || storedTheme === 'light') {
      applyTheme(storedTheme)
    }
  } catch {
    // Fallback safely to default values
  }
})
</script>
