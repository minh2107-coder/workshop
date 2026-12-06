<template>
  <header class="navbar-wrap">
    <div class="container navbar-inner">
      <!-- Brand Logo -->
      <div class="brand-logo" role="button" tabindex="0" @click="selectPage('home')" @keydown.enter="selectPage('home')">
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
      </div>

      <!-- Menu Top -->
      <nav class="nav-links" aria-label="Điều hướng chính">
        <button
          type="button"
          class="nav-link"
          :class="{ active: currentPage === 'home' }"
          @click="selectPage('home')"
        >
          Trang chủ
        </button>
        <button
          type="button"
          class="nav-link"
          :class="{ active: currentPage === 'category' }"
          @click="selectPage('category')"
        >
          Thư viện dự án
        </button>
        <button
          type="button"
          class="nav-link"
          :class="{ active: currentPage === 'workshop' }"
          @click="selectPage('workshop')"
        >
          Không gian xưởng
        </button>
        <button type="button" class="nav-link" @click="jumpToSection('du-an-moi')">
          Dự án mới
        </button>
        <button type="button" class="nav-link" @click="jumpToSection('lich-workshop')">
          Lịch Workshop
        </button>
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
              :value="searchQuery"
              type="text"
              placeholder="Tìm đề tài web..."
              aria-label="Tìm dự án thực hành website"
              @input="onSearchInput"
              @focus="dropdownOpen = true"
              @keydown.enter="submitSearch"
              @keydown.escape="dropdownOpen = false"
            />
            <span class="search-kbd">⌘K</span>
          </div>

          <div v-if="dropdownOpen && searchQuery.trim()" class="search-dropdown" role="listbox">
            <template v-if="quickResults.length">
              <button
                v-for="item in quickResults"
                :key="item.id"
                type="button"
                class="search-dropdown-item"
                @click="pickSearchResult(item.id)"
              >
                <img :src="item.image" :alt="item.title" class="search-dropdown-thumb" />
                <div>
                  <span class="search-dropdown-title">{{ item.title }}</span>
                  <span class="search-dropdown-meta">{{ item.category }} · {{ item.level }}</span>
                </div>
              </button>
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

        <button type="button" class="btn btn-primary btn-sm" @click="$emit('open-booking')">
          Đăng ký thực hành
        </button>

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
          :value="searchQuery"
          type="text"
          placeholder="Tìm dự án website..."
          @input="onSearchInput"
          @keydown.enter="submitSearch"
        />
      </div>
      <button
        type="button"
        class="nav-link"
        :class="{ active: currentPage === 'home' }"
        @click="selectPage('home')"
      >
        Trang chủ
      </button>
      <button
        type="button"
        class="nav-link"
        :class="{ active: currentPage === 'category' }"
        @click="selectPage('category')"
      >
        Thư viện dự án
      </button>
      <button
        type="button"
        class="nav-link"
        :class="{ active: currentPage === 'workshop' }"
        @click="selectPage('workshop')"
      >
        Không gian xưởng
      </button>
      <button type="button" class="nav-link" @click="jumpToSection('du-an-moi')">
        Dự án mới
      </button>
      <button type="button" class="nav-link" @click="jumpToSection('lich-workshop')">
        Lịch Workshop
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { PROJECTS } from '@/data/projects'

const props = defineProps({
  currentPage: { type: String, default: 'home' },
  searchQuery: { type: String, default: '' },
  theme: { type: String, default: 'light' },
})

const emit = defineEmits([
  'change-page',
  'update:searchQuery',
  'open-project',
  'open-booking',
  'toggle-theme',
  'jump-section',
])

const mobileOpen = ref(false)
const dropdownOpen = ref(false)
const searchWrapRef = ref(null)
const searchInputRef = ref(null)

const quickResults = computed(() => {
  const q = props.searchQuery.trim().toLowerCase()
  if (!q) return []
  return PROJECTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.techStack.toLowerCase().includes(q),
  ).slice(0, 5)
})

function selectPage(page) {
  mobileOpen.value = false
  dropdownOpen.value = false
  emit('change-page', page)
}

function jumpToSection(sectionId) {
  mobileOpen.value = false
  emit('jump-section', sectionId)
}

function onSearchInput(event) {
  emit('update:searchQuery', event.target.value)
  dropdownOpen.value = true
}

function submitSearch() {
  mobileOpen.value = false
  dropdownOpen.value = false
  emit('change-page', 'category')
}

function pickSearchResult(projectId) {
  dropdownOpen.value = false
  mobileOpen.value = false
  emit('open-project', projectId)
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
