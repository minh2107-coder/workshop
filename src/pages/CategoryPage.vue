<template>
  <div>
    <!-- Đầu trang Thư viện Dự án -->
    <div class="page-header-band">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <button type="button" @click="$emit('change-page', 'home')">Trang chủ</button>
          <span>/</span>
          <strong style="color: var(--text-main)">Thư viện dự án thực hành</strong>
        </nav>
        <div style="display: flex; align-items: flex-end; justify-content: space-between; gap: 16px; flex-wrap: wrap">
          <div>
            <h1 class="section-title" style="font-size: clamp(26px, 3vw, 36px)">
              Thư viện Đề tài Thực hành Website
            </h1>
            <p class="section-subtitle">
              Lọc theo chủ đề, cấp độ và công nghệ để tìm bản thiết kế website phù hợp với mục tiêu luyện tập của bạn.
            </p>
          </div>
          <span class="badge badge-primary">{{ PROJECTS.length }} Blueprint sẵn sàng</span>
        </div>
      </div>
    </div>

    <!-- Lưới 12 cột: Bộ lọc (3 cột) + Danh sách Dự án (9 cột) -->
    <section class="page-section">
      <div class="container">
        <div class="grid-12">
          <!-- Sidebar Bộ lọc tương tác -->
          <aside class="col-3 col-md-12">
            <div class="filter-panel">
              <div class="filter-group">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px">
                  <h3 class="filter-title" style="margin: 0">Chủ đề Website</h3>
                  <button
                    v-if="hasActiveFilters"
                    type="button"
                    class="btn btn-ghost btn-sm"
                    style="padding: 3px 8px; font-size: 12px; color: var(--brand-primary)"
                    @click="resetFilters"
                  >
                    Đặt lại
                  </button>
                </div>
                <div class="filter-list">
                  <button
                    v-for="cat in PROJECT_CATEGORIES"
                    :key="cat"
                    type="button"
                    class="filter-option"
                    :class="{ active: selectedCategory === cat }"
                    @click="selectedCategory = cat"
                  >
                    <span>{{ cat }}</span>
                    <span class="badge badge-neutral">{{ countByCategory(cat) }}</span>
                  </button>
                </div>
              </div>

              <div class="filter-group">
                <h3 class="filter-title">Cấp độ thực hành</h3>
                <div class="filter-chip-wrap">
                  <button
                    v-for="lv in levels"
                    :key="lv"
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedLevel === lv }"
                    @click="selectedLevel = lv"
                  >
                    {{ lv }}
                  </button>
                </div>
              </div>

              <div class="filter-group">
                <h3 class="filter-title">Công nghệ giao diện</h3>
                <div class="filter-chip-wrap">
                  <button
                    v-for="tag in techTags"
                    :key="tag"
                    type="button"
                    class="filter-chip"
                    :class="{ active: selectedTech === tag }"
                    @click="selectedTech = tag"
                  >
                    {{ tag }}
                  </button>
                </div>
              </div>

              <div class="filter-group">
                <button
                  type="button"
                  class="filter-option"
                  :class="{ active: onlySaved }"
                  style="width: 100%"
                  @click="onlySaved = !onlySaved"
                >
                  <span>Dự án đã lưu</span>
                  <span class="badge badge-primary">{{ savedIds.length }}</span>
                </button>
              </div>
            </div>
          </aside>

          <!-- Cột phải: Toolbar & Grid Dự án -->
          <div class="col-9 col-md-12">
            <div class="catalog-toolbar">
              <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap">
                <div class="catalog-search-input">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  <input
                    :value="searchQuery"
                    type="text"
                    placeholder="Lọc theo tên hoặc kỹ năng..."
                    aria-label="Tìm kiếm trong thư viện dự án"
                    @input="$emit('update:searchQuery', $event.target.value)"
                  />
                </div>
                <span style="font-size: 13.5px; color: var(--text-secondary)">
                  Hiển thị <strong style="color: var(--text-main)">{{ filteredProjects.length }}</strong> / {{ PROJECTS.length }} dự án
                </span>
              </div>

              <div style="display: flex; align-items: center; gap: 10px">
                <label for="sort-ui" style="font-size: 13px; color: var(--text-muted)">Sắp xếp:</label>
                <select id="sort-ui" v-model="sortBy" class="sort-select">
                  <option value="featured">Nổi bật tại xưởng</option>
                  <option value="views">Xem nhiều nhất</option>
                  <option value="newest">Mới cập nhật</option>
                  <option value="duration">Thời lượng ngắn nhất</option>
                </select>
              </div>
            </div>

            <div v-if="filteredProjects.length" class="grid-12">
              <div v-for="project in filteredProjects" :key="project.id" class="col-6 col-sm-12">
                <ProjectCard
                  :project="project"
                  :is-saved="savedIds.includes(project.id)"
                  @view-detail="$emit('open-project', $event)"
                  @open-booking="$emit('open-booking', $event)"
                  @toggle-save="$emit('toggle-save', $event)"
                />
              </div>
            </div>

            <div v-else class="empty-state">
              <h3 style="margin: 0 0 8px; font-family: var(--font-display); font-size: 20px">
                Không tìm thấy dự án phù hợp
              </h3>
              <p style="margin: 0 0 18px; color: var(--text-secondary); font-size: 14.5px">
                Thử bỏ bớt bộ lọc hoặc xóa từ khóa tìm kiếm để xem toàn bộ đề tài thực hành của xưởng.
              </p>
              <button type="button" class="btn btn-primary" @click="resetFilters">
                Đặt lại tất cả bộ lọc
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { PROJECT_CATEGORIES, PROJECTS } from '@/data/projects'

const props = defineProps({
  searchQuery: { type: String, default: '' },
  initialCategory: { type: String, default: 'Tất cả dự án' },
  savedIds: { type: Array, default: () => [] },
})

const emit = defineEmits([
  'change-page',
  'open-project',
  'open-booking',
  'toggle-save',
  'update:searchQuery',
])

const selectedCategory = ref(props.initialCategory || 'Tất cả dự án')
const selectedLevel = ref('Tất cả')
const selectedTech = ref('Tất cả')
const onlySaved = ref(false)
const sortBy = ref('featured')

const levels = ['Tất cả', 'Cơ bản', 'Trung cấp', 'Nâng cao']
const techTags = ['Tất cả', 'Vue 3', 'HTML/CSS', 'Grid 12 cột', 'Responsive']

watch(
  () => props.initialCategory,
  (nextCat) => {
    if (nextCat) {
      selectedCategory.value = nextCat
    }
  },
)

const hasActiveFilters = computed(
  () =>
    selectedCategory.value !== 'Tất cả dự án' ||
    selectedLevel.value !== 'Tất cả' ||
    selectedTech.value !== 'Tất cả' ||
    onlySaved.value ||
    Boolean(props.searchQuery.trim()),
)

function countByCategory(category) {
  if (category === 'Tất cả dự án') return PROJECTS.length
  return PROJECTS.filter((p) => p.category === category).length
}

const filteredProjects = computed(() => {
  const q = props.searchQuery.trim().toLowerCase()
  const list = PROJECTS.filter((p) => {
    if (selectedCategory.value !== 'Tất cả dự án' && p.category !== selectedCategory.value) {
      return false
    }
    if (selectedLevel.value !== 'Tất cả' && p.level !== selectedLevel.value) {
      return false
    }
    if (selectedTech.value !== 'Tất cả' && !p.tags.includes(selectedTech.value)) {
      return false
    }
    if (onlySaved.value && !props.savedIds.includes(p.id)) {
      return false
    }
    if (
      q &&
      !p.title.toLowerCase().includes(q) &&
      !p.shortDesc.toLowerCase().includes(q) &&
      !p.category.toLowerCase().includes(q) &&
      !p.techStack.toLowerCase().includes(q)
    ) {
      return false
    }
    return true
  })

  if (sortBy.value === 'views') {
    return [...list].sort((a, b) => b.views - a.views)
  }
  if (sortBy.value === 'newest') {
    return [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew))
  }
  if (sortBy.value === 'duration') {
    return [...list].sort((a, b) => a.durationHours - b.durationHours)
  }
  return list
})

function resetFilters() {
  selectedCategory.value = 'Tất cả dự án'
  selectedLevel.value = 'Tất cả'
  selectedTech.value = 'Tất cả'
  onlySaved.value = false
  emit('update:searchQuery', '')
}
</script>
