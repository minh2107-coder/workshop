<template>
  <div v-if="project">
    <!-- Breadcrumb -->
    <div class="page-header-band" style="padding: 20px 0">
      <div class="container">
        <nav class="breadcrumb" style="margin-bottom: 0" aria-label="Breadcrumb">
          <RouterLink to="/">Trang chủ</RouterLink>
          <span>/</span>
          <RouterLink :to="{ name: 'category', query: { category: project.category } }">{{ project.category }}</RouterLink>
          <span>/</span>
          <strong style="color: var(--text-main)">{{ project.title }}</strong>
        </nav>
      </div>
    </div>

    <!-- Chi tiết Blueprint dự án (7 cột Preview & Tài liệu + 5 cột Tóm tắt & Đăng ký) -->
    <section class="page-section">
      <div class="container">
        <div class="grid-12-lg">
          <!-- Cột trái: Stage Preview & Tabs -->
          <div class="col-7 col-md-12">
            <div class="detail-stage-card">
              <div class="detail-stage-bar">
                <div style="display: flex; align-items: center; gap: 10px">
                  <div class="window-dots" aria-hidden="true">
                    <span class="window-dot dot-red" />
                    <span class="window-dot dot-amber" />
                    <span class="window-dot dot-green" />
                  </div>
                  <span class="mono" style="font-size: 12px; color: var(--text-secondary)">
                    {{ currentSlide.label }}
                  </span>
                </div>

                <div style="display: flex; align-items: center; gap: 8px">
                  <button
                    type="button"
                    class="btn btn-sm"
                    :class="showGridOverlay ? 'btn-primary' : 'btn-outline'"
                    style="padding: 5px 10px; font-size: 12px"
                    @click="showGridOverlay = !showGridOverlay"
                  >
                    {{ showGridOverlay ? 'Ẩn lưới 12 cột' : 'Hiện lưới 12 cột' }}
                  </button>

                  <div class="console-viewport-switch">
                    <button
                      type="button"
                      class="console-viewport-btn"
                      :class="{ active: frameMode === 'desktop' }"
                      title="Khung Desktop"
                      @click="frameMode = 'desktop'"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <path d="M8 21h8M12 17v4" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      class="console-viewport-btn"
                      :class="{ active: frameMode === 'mobile' }"
                      title="Khung Mobile"
                      @click="frameMode = 'mobile'"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="6" y="2" width="12" height="20" rx="2.5" />
                        <path d="M12 18h.01" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div class="detail-gallery-viewport">
                <div class="detail-frame" :class="{ 'is-mobile': frameMode === 'mobile' }">
                  <div v-if="showGridOverlay" class="grid-overlay-12" aria-hidden="true">
                    <span v-for="n in 12" :key="n" class="grid-overlay-col" />
                  </div>
                  <a :href="currentSlide.src" target="_blank" rel="noopener" :aria-label="'Mở ảnh đầy đủ – ' + currentSlide.label">
                    <img :src="currentSlide.src" :alt="project.title + ' – ' + currentSlide.label" />
                  </a>
                </div>
              </div>
            </div>

            <div class="detail-thumbs">
              <button
                v-for="(thumb, idx) in project.gallery"
                :key="thumb.src"
                type="button"
                class="detail-thumb"
                :class="{ active: activeThumbIdx === idx }"
                :title="thumb.label"
                :aria-pressed="activeThumbIdx === idx"
                @click="activeThumbIdx = idx"
              >
                <img :src="thumb.src" :alt="thumb.label" />
              </button>
            </div>

            <a v-if="currentSlide.sourceUrl" class="gallery-source" :href="currentSlide.sourceUrl" target="_blank" rel="noopener">Nguồn ảnh · {{ currentSlide.label }} ↗</a>

            <!-- Tabs tài liệu dự án -->
            <div class="detail-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                class="detail-tab-btn"
                :class="{ active: activeTab === 'overview' }"
                @click="activeTab = 'overview'"
              >
                Tổng quan & Kỹ năng
              </button>
              <button
                type="button"
                role="tab"
                class="detail-tab-btn"
                :class="{ active: activeTab === 'code' }"
                v-if="project.codeSnippet"
                @click="activeTab = 'code'"
              >
                Code Starter
              </button>
              <button
                type="button"
                role="tab"
                class="detail-tab-btn"
                :class="{ active: activeTab === 'checklist' }"
                v-if="project.checklist.length"
                @click="activeTab = 'checklist'"
              >
                Checklist ({{ completedCount }}/{{ project.checklist.length }})
              </button>
            </div>

            <div v-if="activeTab === 'overview'" class="detail-content-box">
              <h3>Tổng quan đề tài thực hành</h3>
              <p style="margin: 0 0 22px; color: var(--text-secondary)">
                {{ project.overview || project.shortDesc }}
              </p>

              <h3 v-if="project.highlights.length">Các kỹ năng trọng tâm bạn sẽ luyện tập</h3>
              <ul class="detail-list">
                <li v-for="item in project.highlights" :key="item">
                  <span style="color: var(--brand-emerald); font-weight: 700">✓</span>
                  <span>{{ item }}</span>
                </li>
              </ul>
            </div>

            <div v-else-if="activeTab === 'code'" class="detail-content-box">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px">
                <h3 style="margin: 0">Mã gợi ý cho bài thực hành</h3>
                <button type="button" class="btn btn-outline btn-sm" @click="copyCode">
                  {{ copied ? 'Đã sao chép ✓' : 'Sao chép snippet' }}
                </button>
              </div>
              <pre class="studio-code-panel" style="margin: 0"><code>{{ project.codeSnippet }}</code></pre>
            </div>

            <div v-else class="detail-content-box">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 14px">
                <h3 style="margin: 0">Tiêu chí nghiệm thu giao diện</h3>
                <span class="badge badge-emerald">{{ completedCount }}/{{ project.checklist.length }} hoàn thành</span>
              </div>
              <div style="display: flex; flex-direction: column; gap: 10px">
                <button
                  v-for="(item, idx) in project.checklist"
                  :key="idx"
                  type="button"
                  class="checklist-btn"
                  :class="{ checked: checkedIndices.includes(idx) }"
                  @click="toggleCheck(idx)"
                >
                  <span
                    style="
                      width: 20px;
                      height: 20px;
                      border-radius: 6px;
                      border: 1.5px solid var(--border-strong);
                      display: inline-flex;
                      align-items: center;
                      justify-content: center;
                      flex-shrink: 0;
                      margin-top: 1px;
                      color: #ffffff;
                    "
                    :style="{
                      backgroundColor: checkedIndices.includes(idx) ? 'var(--brand-emerald)' : 'transparent',
                      borderColor: checkedIndices.includes(idx) ? 'var(--brand-emerald)' : 'var(--border-strong)',
                    }"
                  >
                    <svg v-if="checkedIndices.includes(idx)" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{{ item }}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Cột phải: Thẻ tóm tắt Blueprint & Đăng ký -->
          <div class="col-5 col-md-12">
            <div class="detail-summary-card">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap">
                <span class="badge badge-primary">{{ project.category }}</span>
                <span class="badge badge-neutral">{{ project.viewsText }} lượt xem</span>
              </div>

              <h1 class="detail-title">{{ project.title }}</h1>

              <p style="margin: 0; font-size: 14.5px; color: var(--text-secondary)">
                {{ project.shortDesc }}
              </p>

              <div v-if="project.projectUrl || project.repositoryUrl" class="project-links">
                <a v-if="project.projectUrl" class="btn btn-primary btn-sm" :href="project.projectUrl" target="_blank" rel="noopener">Mở website dự án ↗</a>
                <a v-if="project.repositoryUrl" class="btn btn-outline btn-sm" :href="project.repositoryUrl" target="_blank" rel="noopener">Xem mã nguồn ↗</a>
              </div>

              <div class="detail-spec-grid">
                <div class="detail-spec-cell">
                  <span>Thời lượng ước tính</span>
                  <strong>{{ project.duration }}</strong>
                </div>
                <div class="detail-spec-cell">
                  <span>Cấp độ</span>
                  <strong>{{ project.level }}</strong>
                </div>
                <div class="detail-spec-cell">
                  <span>Công nghệ chính</span>
                  <strong>{{ project.techStack }}</strong>
                </div>
                <div class="detail-spec-cell">
                  <span>Thư viện ảnh</span>
                  <strong>{{ project.screensCount }}</strong>
                </div>
              </div>

              <div v-if="practiceModes.length">
                <span style="font-size: 13px; font-weight: 600; color: var(--text-main)">
                  Chọn hình thức thực hành tại xưởng
                </span>
                <div class="slot-pills">
                  <button
                    v-for="mode in practiceModes"
                    :key="mode"
                    type="button"
                    class="slot-pill"
                    :class="{ active: selectedMode === mode }"
                    :aria-pressed="selectedMode === mode"
                    @click="selectedMode = mode"
                  >
                    {{ mode }}
                  </button>
                </div>
              </div>

              <div style="display: flex; flex-direction: column; gap: 10px">
                <PracticeAction class="btn btn-primary btn-lg" :disabled="!practiceModes.length" @book="$emit('open-booking', project.id, '', selectedMode)">
                  {{ practiceModes.length ? 'Đăng ký thực hành đề tài này' : 'Các buổi học đã hết chỗ' }}
                </PracticeAction>
                <button type="button" class="btn btn-outline btn-lg" @click="$emit('toggle-save', project.id)">
                  {{ isSaved ? 'Đã lưu vào danh sách thực hành ✓' : 'Lưu vào danh sách thực hành' }}
                </button>
              </div>

              <div class="instructor-box">
                <div class="instructor-avatar">{{ project.mentor.initials }}</div>
                <div>
                  <strong style="display: block; font-size: 14px; color: var(--text-main)">
                    {{ project.mentor.name }} · {{ project.mentor.role }}
                  </strong>
                  <span style="font-size: 12.5px; color: var(--text-secondary)">
                    {{ project.mentor.experience }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Các dự án tương tự -->
    <section class="page-section" style="padding-top: 12px">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">Tiếp tục rèn luyện</span>
            <h2 class="section-title">Các đề tài thực hành liên quan</h2>
          </div>
          <RouterLink class="btn btn-secondary btn-sm" to="/projects">
            Xem toàn bộ thư viện →
          </RouterLink>
        </div>

        <div class="grid-12">
          <div v-for="rel in relatedProjects" :key="rel.id" class="col-4 col-md-6 col-sm-12">
            <ProjectCard
              :project="rel"
              :is-saved="savedIds.includes(rel.id)"
              @open-booking="$emit('open-booking', $event)"
              @toggle-save="$emit('toggle-save', $event)"
            />
          </div>
        </div>
      </div>
    </section>
  </div>
  <section v-else class="container page-section">
    <h1 class="section-title">Không tìm thấy dự án</h1>
    <RouterLink class="btn btn-outline" to="/projects">Về thư viện dự án</RouterLink>
  </section>
</template>

<script setup>
import PracticeAction from '@/components/PracticeAction.vue'
import { computed, ref, watch } from 'vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { PROJECTS, openWorkshopSessions } from '@/data/projects'
import { requestFormats, sessionFormats } from '../../shared/workshopFormats.js'

const props = defineProps({
  projectId: { type: String, required: true },
  savedIds: { type: Array, default: () => [] },
})

const emit = defineEmits(['open-booking', 'toggle-save', 'notify'])

const activeThumbIdx = ref(0)
const frameMode = ref('desktop')
const showGridOverlay = ref(false)
const activeTab = ref('overview')
const selectedMode = ref('')
const copied = ref(false)
const checkedIndices = ref([0])

const practiceModes = computed(() => {
  const sessions = openWorkshopSessions.value.filter(session => session.projectId === props.projectId)
  return sessions.length ? [...new Set(sessions.filter(s => s.takenSeats < s.totalSeats).flatMap(sessionFormats))] : requestFormats
})
watch(practiceModes, modes => {
  if (!modes.includes(selectedMode.value)) selectedMode.value = modes[0] || ''
}, { immediate: true })

const project = computed(() => PROJECTS.find((p) => p.id === props.projectId))

const isSaved = computed(() => props.savedIds.includes(project.value.id))

const currentSlide = computed(
  () => project.value.gallery[activeThumbIdx.value] || project.value.gallery[0],
)

const relatedProjects = computed(() =>
  PROJECTS.filter((p) => p.id !== project.value.id).slice(0, 3),
)

const completedCount = computed(() => checkedIndices.value.length)

watch(
  () => props.projectId,
  () => {
    activeThumbIdx.value = 0
    activeTab.value = 'overview'
    checkedIndices.value = [0]
    copied.value = false
  },
)

function toggleCheck(idx) {
  if (checkedIndices.value.includes(idx)) {
    checkedIndices.value = checkedIndices.value.filter((i) => i !== idx)
  } else {
    checkedIndices.value = [...checkedIndices.value, idx]
  }
}

async function copyCode() {
  try {
    await navigator.clipboard.writeText(project.value.codeSnippet)
    copied.value = true
    emit('notify', 'Đã sao chép đoạn mã gợi ý vào bộ nhớ tạm')
    setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    emit('notify', 'Không thể tự động sao chép, vui lòng chọn trực tiếp đoạn code')
  }
}
</script>
