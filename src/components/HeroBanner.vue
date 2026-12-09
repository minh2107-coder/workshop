<template>
  <section class="hero-section">
    <div class="hero-glow" aria-hidden="true" />
    <div class="container hero-inner">
      <div class="grid-12-lg" style="align-items: center">
        <!-- Cột nội dung giới thiệu Xưởng thực hành Website (6 cột) -->
        <div class="col-6 col-md-12">
          <div class="hero-eyebrow">
            <span class="pulse-dot" aria-hidden="true" />
            <span>Xưởng Thực Hành Website · Mở đăng ký Lab cuối tuần</span>
          </div>

          <h1 class="hero-title">
            Từ ý tưởng đến
            <span class="hero-title-gradient">giao diện website</span>
            chuẩn sản phẩm
          </h1>

          <p class="hero-desc">
            WebCraft là xưởng thực hành thiết kế UI và lập trình Frontend thực chiến.
            Học viên trực tiếp dựng layout lưới 12 cột, đóng gói Vue 3 Component và được Mentor review từng chi tiết giao diện.
          </p>

          <div class="hero-cta-row">
<<<<<<< HEAD
            <RouterLink class="btn btn-primary btn-lg" to="/projects">
              Khám phá kho dự án
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </RouterLink>
            <RouterLink class="btn btn-outline btn-lg" to="/workshop">
              Tìm hiểu về xưởng
            </RouterLink>
=======
            <button type="button" class="btn btn-primary btn-lg" @click="$emit('open-booking')">
              Đăng ký buổi thực hành miễn phí
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </button>
            <button type="button" class="btn btn-outline btn-lg" @click="$emit('change-page', 'category')">
              Khám phá kho dự án
            </button>
>>>>>>> e1736d1bd818d968d5839362fdf73c6afaffe5bf
          </div>

          <div class="hero-conversion-note">
            <span class="hero-conversion-check" aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            Không cần laptop cao cấp · Hướng dẫn từng bước · Nhận Mentor Review
          </div>

          <div class="hero-metrics">
            <div>
              <span class="hero-metric-val">120+</span>
              <span class="hero-metric-label">Học viên thực hành</span>
            </div>
            <div>
              <span class="hero-metric-val">08+</span>
              <span class="hero-metric-label">Dự án thực chiến</span>
            </div>
            <div>
              <span class="hero-metric-val">1 : 1</span>
              <span class="hero-metric-label">Mentor Review UI</span>
            </div>
          </div>
        </div>

        <!-- Cột Interactive Studio Console (6 cột) -->
        <div class="col-6 col-md-12">
          <div class="studio-console">
            <div class="studio-console-bar">
              <div class="window-dots" aria-hidden="true">
                <span class="window-dot dot-red" />
                <span class="window-dot dot-amber" />
                <span class="window-dot dot-green" />
              </div>

              <div class="console-tabs" role="tablist" aria-label="Chế độ xem xưởng thực hành">
                <button
                  type="button"
                  role="tab"
                  class="console-tab"
                  :class="{ active: activeMode === 'preview' }"
                  @click="activeMode = 'preview'"
                >
                  Live UI
                </button>
                <button
                  type="button"
                  role="tab"
                  class="console-tab"
                  :class="{ active: activeMode === 'grid' }"
                  @click="activeMode = 'grid'"
                >
                  12-Col Grid
                </button>
                <button
                  type="button"
                  role="tab"
                  class="console-tab"
                  :class="{ active: activeMode === 'code' }"
                  @click="activeMode = 'code'"
                >
                  Vue 3 Code
                </button>
              </div>

              <div class="console-viewport-switch" aria-label="Chế độ màn hình">
                <button
                  type="button"
                  class="console-viewport-btn"
                  :class="{ active: viewport === 'desktop' }"
                  title="Xem khung Desktop"
                  @click="viewport = 'desktop'"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                </button>
                <button
                  type="button"
                  class="console-viewport-btn"
                  :class="{ active: viewport === 'mobile' }"
                  title="Xem khung Mobile"
                  @click="viewport = 'mobile'"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="6" y="2" width="12" height="20" rx="2.5" />
                    <path d="M12 18h.01" />
                  </svg>
                </button>
              </div>
            </div>

            <div class="studio-console-stage">
              <div
                v-if="activeMode !== 'code'"
                class="preview-canvas-frame"
                :class="{ 'is-mobile': viewport === 'mobile' }"
              >
                <!-- 12-Column Architectural Overlay -->
                <div v-if="activeMode === 'grid'" class="grid-overlay-12" aria-hidden="true">
                  <span v-for="n in 12" :key="n" class="grid-overlay-col" />
                </div>

                <div class="mini-ui-nav">
                  <div class="mini-ui-logo">
                    <span
                      style="width: 14px; height: 14px; border-radius: 4px; background: linear-gradient(135deg, #4f46e5, #0ea5e9); display: inline-block"
                    />
                    <span>studio.webcraft</span>
                  </div>
                  <div class="mini-ui-pills">
                    <span class="mini-ui-pill" />
                    <span class="mini-ui-pill" />
                    <span class="mini-ui-pill" style="background-color: var(--brand-primary); width: 38px" />
                  </div>
                </div>

                <div class="mini-ui-hero">
                  <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px">
                    <div>
                      <span
                        class="mono"
                        style="font-size: 10px; font-weight: 700; color: var(--brand-primary); text-transform: uppercase"
                      >
                        Blueprint #01 · Responsive
                      </span>
                      <div style="font-size: 14px; font-weight: 700; color: var(--text-main); margin: 3px 0">
                        Xây dựng Giao diện Web Hiện Đại
                      </div>
                      <div style="font-size: 11.5px; color: var(--text-secondary)">
                        Tách component chuẩn, CSS tokens sạch và 12 cột cân đối.
                      </div>
                    </div>
                    <span class="badge badge-emerald" style="font-size: 10.5px; flex-shrink: 0">98/100 UI</span>
                  </div>
                </div>

                <div class="mini-ui-cards">
                  <div class="mini-ui-card">
                    <div class="mini-ui-thumb" style="background: linear-gradient(135deg, #4f46e5, #818cf8)" />
                    <div style="font-size: 11.5px; font-weight: 700; color: var(--text-main)">E-Commerce UI</div>
                    <div style="font-size: 10.5px; color: var(--text-muted)">Vue 3 · Grid 12</div>
                  </div>
                  <div class="mini-ui-card">
                    <div class="mini-ui-thumb" style="background: linear-gradient(135deg, #0ea5e9, #38bdf8)" />
                    <div style="font-size: 11.5px; font-weight: 700; color: var(--text-main)">SaaS Analytics</div>
                    <div style="font-size: 10.5px; color: var(--text-muted)">Dark / Light Mode</div>
                  </div>
                  <div class="mini-ui-card">
                    <div class="mini-ui-thumb" style="background: linear-gradient(135deg, #10b981, #34d399)" />
                    <div style="font-size: 11.5px; font-weight: 700; color: var(--text-main)">Bento Landing</div>
                    <div style="font-size: 10.5px; color: var(--text-muted)">HTML5 · Modern CSS</div>
                  </div>
                </div>
              </div>

              <div v-else class="studio-code-panel">
                <div><span class="code-line-num">1</span><span class="tok-comment">// WebCraft Studio · Responsive 12-Col Layout</span></div>
                <div><span class="code-line-num">2</span><span class="tok-tag">&lt;section</span> <span class="tok-attr">class</span>=<span class="tok-str">"container grid-12"</span><span class="tok-tag">&gt;</span></div>
                <div><span class="code-line-num">3</span>  <span class="tok-tag">&lt;ProjectCard</span></div>
                <div><span class="code-line-num">4</span>    <span class="tok-kw">v-for</span>=<span class="tok-str">"item in projects"</span></div>
                <div><span class="code-line-num">5</span>    <span class="tok-attr">:key</span>=<span class="tok-str">"item.id"</span></div>
                <div><span class="code-line-num">6</span>    <span class="tok-attr">class</span>=<span class="tok-str">"col-4 col-md-6 col-sm-12"</span></div>
                <div><span class="code-line-num">7</span>    <span class="tok-attr">:project</span>=<span class="tok-str">"item"</span></div>
                <div><span class="code-line-num">8</span>  <span class="tok-tag">/&gt;</span></div>
                <div><span class="code-line-num">9</span><span class="tok-tag">&lt;/section&gt;</span></div>
              </div>
            </div>

            <div class="studio-console-footer">
              <span class="mono">
                {{ viewport === 'desktop' ? '1280px · Desktop Grid' : '375px · Mobile Stack' }}
                {{ activeMode === 'grid' ? ' · Hiển thị 12 cột' : '' }}
              </span>
              <RouterLink
                class="btn btn-ghost btn-sm"
                style="padding: 4px 10px; font-size: 12px; color: var(--brand-primary)"
                :to="{ name: 'detail', params: { projectId: 'saas-analytics' } }"
              >
                Mở Blueprint mẫu →
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

<<<<<<< HEAD
=======
defineEmits(['change-page', 'open-project', 'open-booking'])

>>>>>>> e1736d1bd818d968d5839362fdf73c6afaffe5bf
const activeMode = ref('preview')
const viewport = ref('desktop')
</script>
