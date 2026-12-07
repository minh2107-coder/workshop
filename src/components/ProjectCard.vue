<template>
  <article class="project-card">
    <div class="card-media" @click="$emit('view-detail', project.id)">
      <img :src="project.image" :alt="project.title" loading="lazy" />
      <div class="card-badges">
        <span
          class="card-pill"
          :class="{
            'card-pill-new': project.badgeText === 'Dự án mới',
            'card-pill-popular': project.badgeText === 'Xem nhiều nhất',
          }"
        >
          {{ project.badgeText }}
        </span>

        <button
          type="button"
          class="card-bookmark-btn"
          :class="{ saved: isSaved }"
          :aria-label="isSaved ? 'Bỏ lưu dự án' : 'Lưu dự án thực hành'"
          :title="isSaved ? 'Đã lưu' : 'Lưu để thực hành'"
          @click.stop="$emit('toggle-save', project.id)"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" :fill="isSaved ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>
    </div>

    <div class="card-body">
      <div class="card-meta-top">
        <span class="card-category">{{ project.category }}</span>
        <span class="mono">{{ project.duration }}</span>
      </div>

      <h3 class="card-title" @click="$emit('view-detail', project.id)">
        {{ project.title }}
      </h3>

      <p class="card-desc">{{ project.shortDesc }}</p>

      <div class="card-specs">
        <span class="card-spec-tag">{{ project.techStack }}</span>
        <span class="card-spec-tag">{{ project.level }}</span>
        <span class="card-spec-tag">{{ project.breakpoints }}</span>
      </div>

      <div class="card-footer">
        <div class="card-stat-row">
          <span class="card-format-badge">{{ project.screensCount }}</span>
          <span style="display: inline-flex; align-items: center; gap: 5px">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            {{ project.viewsText }} lượt xem
          </span>
        </div>

        <div class="card-actions">
          <button type="button" class="btn btn-outline btn-sm" @click="$emit('view-detail', project.id)">
            Xem Blueprint
          </button>
          <button type="button" class="btn btn-primary btn-sm" @click="$emit('open-booking', project.id)">
            Thực hành ngay
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({
  project: { type: Object, required: true },
  isSaved: { type: Boolean, default: false },
})

defineEmits(['view-detail', 'open-booking', 'toggle-save'])
</script>
