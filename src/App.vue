<template>
<<<<<<< HEAD
  <RouterView v-if="$route.name === 'admin'" :theme="theme" @toggle-theme="toggleTheme" />
  <RouterView v-else-if="$route.name === 'login' || $route.name === 'signup'" :key="$route.name" />
  <div v-else-if="$route.matched.length" class="workshop-app">
    <NavbarTop :theme="theme" @open-booking="openBookingModal" @toggle-theme="toggleTheme" />

    <main>
      <RouterView
        :saved-ids="$route.name === 'workshop' ? undefined : savedIds"
=======
  <div class="workshop-app">
    <a class="skip-link" href="#main-content">Bỏ qua điều hướng</a>
    <NavbarTop
      v-model:search-query="searchQuery"
      :current-page="currentPage"
      :theme="theme"
      @change-page="goPage"
      @open-project="openProject"
      @open-booking="openBookingModal"
      @toggle-theme="toggleTheme"
      @jump-section="jumpToHomeSection"
    />

    <main id="main-content">
      <HomePage
        v-if="currentPage === 'home'"
        :saved-ids="savedIds"
        @change-page="goPage"
        @open-project="openProject"
>>>>>>> e1736d1bd818d968d5839362fdf73c6afaffe5bf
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
      :initial-project-id="bookingProjectId"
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
import { currentUser } from '@/auth'
import NavbarTop from '@/components/NavbarTop.vue'
import AppFooter from '@/components/AppFooter.vue'
import BookingModal from '@/components/BookingModal.vue'

const theme = ref('light')
const savedIds = ref(['ecommerce-minimal', 'saas-analytics'])
const bookingOpen = ref(false)
const bookingProjectId = ref('ecommerce-minimal')
const toastMessage = ref('')
let toastTimer = null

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

function openBookingModal(projectId) {
  bookingProjectId.value = typeof projectId === 'string' && projectId ? projectId : 'workshop-intro'
  bookingOpen.value = true
}

function toggleSave(projectId) {
  if (savedIds.value.includes(projectId)) {
    savedIds.value = savedIds.value.filter((id) => id !== projectId)
    showToast('Đã bỏ khỏi danh sách thực hành')
  } else {
    savedIds.value = [...savedIds.value, projectId]
    showToast('Đã lưu vào danh sách thực hành của bạn')
  }
  try {
    localStorage.setItem('webcraft-saved', JSON.stringify(savedIds.value))
  } catch {
    // Ignore storage errors
  }
}

function onBookingSubmitted(projectTitle) {
  showToast(`Đã giữ chỗ thực hành cho dự án: ${projectTitle}`)
}

function showToast(msg) {
  toastMessage.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 3200)
}

onMounted(() => {
  try {
    const storedTheme = localStorage.getItem('webcraft-theme')
    if (storedTheme === 'dark' || storedTheme === 'light') {
      applyTheme(storedTheme)
    }
    const storedSaved = localStorage.getItem('webcraft-saved')
    if (storedSaved) {
      const parsed = JSON.parse(storedSaved)
      if (Array.isArray(parsed)) savedIds.value = parsed
    }
  } catch {
    // Fallback safely to default values
  }
})
</script>
