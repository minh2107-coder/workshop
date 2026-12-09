<template>
  <header class="navbar-wrap">
    <div class="container navbar-inner">
      <!-- Brand Logo -->
      <RouterLink to="/" class="brand-logo" aria-label="WebCraft – Trang chủ" @click="closeMenus">
        <span class="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <path d="M3 9h18" />
            <path d="M9.5 13.5 7.5 15.5l2 2" />
            <path d="m14.5 13.5 2 2-2 2" />
          </svg>
        </span>
        <div class="brand-text">
          <div class="brand-name-row">
            <span class="brand-name">WebCraft</span>
            <span class="brand-tag">LAB</span>
          </div>
          <span class="brand-sub">Xưởng Thực Hành Website</span>
        </div>
      </RouterLink>

      <!-- Menu Top -->
      <nav class="nav-links" aria-label="Điều hướng chính">
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          :class="{ active: activeLink === link.to }"
          :aria-current-value="activeLink === link.to ? 'page' : 'false'"
          @click="closeMenus"
        >
          {{ link.label }}
        </RouterLink>
        <AccountAction class="nav-link" />
      </nav>

      <!-- Search, Theme Switcher & Primary CTA -->
      <div class="nav-actions">
        <div ref="searchWrapRef" class="nav-search-wrap">
          <div class="nav-search-box">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref="searchInputRef"
              v-model="searchQuery"
              type="text"
              placeholder="Tìm đề tài web..."
              aria-label="Tìm dự án thực hành website"
              @input="dropdownOpen = true"
              @focus="dropdownOpen = true"
              @keydown.enter="submitSearch"
              @keydown.escape="dropdownOpen = false"
            />
            <span class="search-kbd">⌘K</span>
          </div>

          <div v-if="dropdownOpen && searchQuery.trim()" class="search-dropdown" aria-label="Dự án phù hợp" role="navigation">
            <template v-if="quickResults.length">
              <RouterLink
                v-for="item in quickResults"
                :key="item.id"
                :to="{ name: 'detail', params: { projectId: item.id } }"
                class="search-dropdown-item"
                @click="closeMenus"
              >
                <img :src="item.image" :alt="item.title" class="search-dropdown-thumb" />
                <div>
                  <span class="search-dropdown-title">{{ item.title }}</span>
                  <span class="search-dropdown-meta">{{ item.category }} · {{ item.level }}</span>
                </div>
              </RouterLink>
            </template>
            <div v-else style="padding: 14px 12px; text-align: center; font-size: 13px; color: var(--text-muted)">
              Không tìm thấy đề tài phù hợp với "{{ searchQuery }}"
            </div>
          </div>
        </div>

        <button
          type="button"
          class="btn-icon"
          :aria-label="theme === 'dark' ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối'"
          :title="theme === 'dark' ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối'"
          @click="$emit('toggle-theme')"
        >
          <svg v-if="theme === 'dark'" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg v-else width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </button>

        <RouterLink v-if="!currentUser" to="/login" class="btn btn-primary btn-sm">Đăng nhập</RouterLink>
        <PracticeAction v-else class="btn btn-primary btn-sm" @book="closeMenus(); $emit('open-booking')" />

        <button
          type="button"
          class="btn-icon mobile-menu-btn"
          aria-label="Mở menu điều hướng"
          @click="mobileOpen = !mobileOpen"
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path v-if="!mobileOpen" d="M4 7h16M4 12h16M4 17h16" />
            <path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <div v-if="mobileOpen" class="mobile-drawer">
      <div class="catalog-search-input" style="margin-bottom: 6px">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Tìm dự án website..."
          @input="dropdownOpen = true"
          @keydown.enter="submitSearch"
        />
      </div>
      <RouterLink
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        class="nav-link"
        :class="{ active: activeLink === link.to }"
        :aria-current-value="activeLink === link.to ? 'page' : 'false'"
        @click="closeMenus"
      >
        {{ link.label }}
      </RouterLink>
      <AccountAction class="nav-link" />
    </div>
  </header>
</template>

<script setup>
import PracticeAction from '@/components/PracticeAction.vue'
import AccountAction from '@/components/AccountAction.vue'
import { currentUser } from '@/auth'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCatalogSearch } from '@/useCatalogSearch'
import { PROJECTS } from '@/data/projects'

defineProps({
  theme: { type: String, default: 'light' },
})

defineEmits(['open-booking', 'toggle-theme'])

const route = useRoute()
const router = useRouter()
const searchQuery = useCatalogSearch()
const activeLink = computed(() => (route.path.replace(/\/$/, '') || '/') + route.hash)
const navLinks = [
  { to: '/', label: 'Trang chủ' },
  { to: '/projects', label: 'Thư viện dự án' },
  { to: '/workshop', label: 'Không gian xưởng' },
  { to: '/#du-an-moi', label: 'Dự án mới' },
  { to: '/#lich-workshop', label: 'Lịch Workshop' },
]

const mobileOpen = ref(false)
const dropdownOpen = ref(false)
const searchWrapRef = ref(null)
const searchInputRef = ref(null)

const quickResults = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return []
  return PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.techStack.toLowerCase().includes(q),
  ).slice(0, 5)
})

function closeMenus() {
  mobileOpen.value = false
  dropdownOpen.value = false
}

watch([() => route.path, () => route.hash], closeMenus)

function submitSearch() {
  closeMenus()
  router.push({ name: 'category', query: { q: searchQuery.value.trim() || undefined } })
}

function handleGlobalKeydown(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchInputRef.value?.focus()
    dropdownOpen.value = true
  }
}

function handleClickOutside(e) {
  if (searchWrapRef.value && !searchWrapRef.value.contains(e.target)) {
    dropdownOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleGlobalKeydown)
  document.addEventListener('click', handleClickOutside)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleGlobalKeydown)
  document.removeEventListener('click', handleClickOutside)
})
</script>
