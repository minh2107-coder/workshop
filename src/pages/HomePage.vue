<template>
  <div>
    <!-- Hero Banner với Studio Console tương tác -->
    <HeroBanner
      @change-page="$emit('change-page', $event)"
      @open-project="$emit('open-project', $event)"
      @open-booking="$emit('open-booking', $event)"
    />

    <!-- Dải công nghệ & tiêu chuẩn thực hành tại xưởng -->
    <section class="tech-strip">
      <div class="container">
        <div class="tech-strip-inner">
          <span class="tech-strip-label">Chuẩn kỹ thuật tại xưởng</span>
          <div class="tech-pills">
            <span class="tech-pill"><span class="tech-dot" style="background: #4f46e5" />HTML5 Semantic</span>
            <span class="tech-pill"><span class="tech-dot" style="background: #0ea5e9" />CSS Grid 12-Col</span>
            <span class="tech-pill"><span class="tech-dot" style="background: #10b981" />Vue 3 Composition</span>
            <span class="tech-pill"><span class="tech-dot" style="background: #f59e0b" />Design Tokens</span>
            <span class="tech-pill"><span class="tech-dot" style="background: #8b5cf6" />Figma to Code</span>
            <span class="tech-pill"><span class="tech-dot" style="background: #ec4899" />Responsive UI</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Minh chứng cộng đồng & đánh giá học viên -->
    <section class="page-section social-proof-section">
      <div class="container">
        <div class="social-proof-header">
          <div>
            <span class="section-kicker">Cộng đồng WebCraft</span>
            <h2 class="section-title">Được học viên lựa chọn để thực hành mỗi tuần</h2>
          </div>
          <div class="rating-summary" aria-label="Đánh giá trung bình 4.9 trên 5">
            <div class="rating-stars" aria-hidden="true">★★★★★</div>
            <strong>4.9/5</strong>
            <span>đánh giá từ học viên</span>
          </div>
        </div>

        <div class="grid-12 proof-grid">
          <article class="proof-card col-4 col-md-6 col-sm-12">
            <div class="proof-quote-mark" aria-hidden="true">“</div>
            <div class="proof-stars" aria-label="5 trên 5 sao">★★★★★</div>
            <blockquote>
              Mentor chỉ ra chính xác lỗi layout và cách tách component. Sau buổi học, tôi có thêm một dự án portfolio hoàn chỉnh để demo.
            </blockquote>
            <div class="proof-person">
              <span class="proof-avatar proof-avatar-indigo">TN</span>
              <div>
                <strong>Trần Ngọc</strong>
                <span>Frontend Fresher · Học viên Cohort 08</span>
              </div>
            </div>
          </article>

          <article class="proof-card col-4 col-md-6 col-sm-12">
            <div class="proof-quote-mark" aria-hidden="true">“</div>
            <div class="proof-stars" aria-label="5 trên 5 sao">★★★★★</div>
            <blockquote>
              Mình thích cách xưởng yêu cầu làm theo đặc tả thay vì copy code. Dự án SaaS Dashboard giúp mình tự tin hơn khi phỏng vấn.
            </blockquote>
            <div class="proof-person">
              <span class="proof-avatar proof-avatar-cyan">MA</span>
              <div>
                <strong>Minh Anh</strong>
                <span>UI Developer · Học viên Cohort 07</span>
              </div>
            </div>
          </article>

          <article class="proof-card col-4 col-md-12">
            <div class="proof-quote-mark" aria-hidden="true">“</div>
            <div class="proof-stars" aria-label="5 trên 5 sao">★★★★★</div>
            <blockquote>
              Buổi Mentor Review rất cụ thể: màu sắc, spacing, responsive và accessibility đều được kiểm tra từng phần.
            </blockquote>
            <div class="proof-person">
              <span class="proof-avatar proof-avatar-emerald">QH</span>
              <div>
                <strong>Quốc Huy</strong>
                <span>Web Designer · Học viên Cohort 06</span>
              </div>
            </div>
          </article>
        </div>

        <div class="proof-note">
          <span class="proof-note-dot" aria-hidden="true" />
          Mỗi dự án đều có checklist kỹ thuật, tiêu chí UI và nhận xét Mentor trước khi đưa vào portfolio.
        </div>
      </div>
    </section>

    <!-- Bento Grid: Giới thiệu Xưởng thực hành Website -->
    <section class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">Về xưởng thực hành WebCraft</span>
            <h2 class="section-title">Học làm web như trong một Product Studio</h2>
            <p class="section-subtitle">
              Thay vì chỉ xem video lý thuyết, bạn trực tiếp phân tích đặc tả giao diện, thiết lập Design System và hoàn thiện website hoàn chỉnh.
            </p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" @click="$emit('change-page', 'workshop')">
            Khám phá không gian xưởng →
          </button>
        </div>

        <div class="grid-12">
          <!-- Bento 1 (7 cols - Dark Highlight) -->
          <div class="col-7 col-md-12">
            <div class="bento-card bento-card-dark">
              <div>
                <div class="bento-icon" style="background: rgba(99, 102, 241, 0.22); color: #a5b4fc">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="3" width="7" height="7" rx="1.5" />
                    <rect x="14" y="14" width="7" height="7" rx="1.5" />
                    <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  </svg>
                </div>
                <h3>Chuẩn hóa Design System & Hệ thống Lưới 12 Cột</h3>
                <p>
                  Mọi dự án đều bắt đầu bằng bộ CSS Tokens rõ ràng cho màu sắc, khoảng cách và typography, giúp giao diện sắc nét trên cả Desktop lẫn Mobile.
                </p>
              </div>

              <div class="bento-visual-box" style="background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.12)">
                <div class="token-swatch-row">
                  <span class="token-swatch" style="background: rgba(15, 23, 42, 0.8); color: #f8fafc; border-color: rgba(255, 255, 255, 0.12)">
                    <span class="swatch-dot" style="background: #4f46e5" /> --brand-primary
                  </span>
                  <span class="token-swatch" style="background: rgba(15, 23, 42, 0.8); color: #f8fafc; border-color: rgba(255, 255, 255, 0.12)">
                    <span class="swatch-dot" style="background: #0ea5e9" /> --brand-accent
                  </span>
                  <span class="token-swatch" style="background: rgba(15, 23, 42, 0.8); color: #f8fafc; border-color: rgba(255, 255, 255, 0.12)">
                    <span class="swatch-dot" style="background: #10b981" /> grid-cols: 12
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Bento 2 (5 cols - Code Review) -->
          <div class="col-5 col-md-12">
            <div class="bento-card">
              <div>
                <div class="bento-icon" style="background: var(--bg-tint-cyan); color: var(--brand-accent)">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </div>
                <h3>Mentor Review UI & Code 1:1</h3>
                <p>
                  Nhận góp ý chi tiết về cấu trúc component, độ tương phản màu, khoảng thở layout và khả năng tái sử dụng mã nguồn.
                </p>
              </div>

              <div class="bento-visual-box">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px">
                  <strong style="font-size: 12.5px">Hoàng Anh · Mentor</strong>
                  <span class="badge badge-emerald" style="font-size: 11px">Đã duyệt UI</span>
                </div>
                <p style="font-size: 12.5px; margin: 0">
                  "Grid 12 cột cân đối, thử thêm <code class="mono">margin-top: auto</code> ở chân ProjectCard để các nút luôn thẳng hàng."
                </p>
              </div>
            </div>
          </div>

          <!-- Bento 3 (4 cols) -->
          <div class="col-4 col-md-6 col-sm-12">
            <div class="bento-card">
              <div>
                <div class="bento-icon" style="background: var(--bg-tint-primary); color: var(--brand-primary)">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                </div>
                <h3>Đề tài sát sản phẩm thật</h3>
                <p>Từ Thương mại điện tử, Dashboard SaaS, LMS học trực tuyến đến hệ thống Đặt lịch và Design System Kit.</p>
              </div>
            </div>
          </div>

          <!-- Bento 4 (4 cols) -->
          <div class="col-4 col-md-6 col-sm-12">
            <div class="bento-card">
              <div>
                <div class="bento-icon" style="background: var(--bg-tint-emerald); color: var(--brand-emerald)">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3>Workshop Offline & Online Hybrid</h3>
                <p>Tham gia phòng Lab tại Quận 1 vào cuối tuần hoặc thực hành trực tuyến cùng cộng đồng học viên năng động.</p>
              </div>
            </div>
          </div>

          <!-- Bento 5 (4 cols) -->
          <div class="col-4 col-md-12">
            <div class="bento-card">
              <div>
                <div class="bento-icon" style="background: var(--bg-tint-amber); color: var(--brand-amber)">
                  <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                </div>
                <h3>Hoàn thiện Portfolio ấn tượng</h3>
                <p>Mỗi bài thực hành đạt chuẩn được đóng gói thành Case Study và triển khai live để bạn tự tin ứng tuyển.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Phần 1: Các dự án mới nhất -->
    <section id="du-an-moi" class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">Mới cập nhật tại xưởng</span>
            <h2 class="section-title">Các dự án thực hành mới nhất</h2>
            <p class="section-subtitle">
              Những đề tài xây dựng giao diện website mới nhất với bố cục lưới 12 cột hiện đại, sạch sẽ và chuẩn UX.
            </p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" @click="$emit('change-page', 'category')">
            Xem tất cả ({{ PROJECTS.length }}) →
          </button>
        </div>

        <div class="grid-12">
          <div v-for="project in newestProjects" :key="project.id" class="col-4 col-md-6 col-sm-12">
            <ProjectCard
              :project="project"
              :is-saved="savedIds.includes(project.id)"
              @view-detail="$emit('open-project', $event)"
              @open-booking="$emit('open-booking', $event)"
              @toggle-save="$emit('toggle-save', $event)"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Quy trình 4 bước tại xưởng -->
    <section class="page-section">
      <div class="container">
        <div class="pipeline-box">
          <div class="section-header" style="margin-bottom: 24px">
            <div>
              <span class="section-kicker">Quy trình thực chiến</span>
              <h2 class="section-title">4 bước hoàn thiện một dự án tại xưởng</h2>
            </div>
            <span class="badge badge-primary">Bài bản · Rõ ràng · Có Mentor đồng hành</span>
          </div>

          <div class="grid-12">
            <div class="col-3 col-md-6 col-sm-12">
              <div class="pipeline-step">
                <span class="pipeline-num">STEP 01</span>
                <h4>Đọc Spec & Chia Lưới 12 Cột</h4>
                <p>Phân tích wireframe, xác định vùng Navbar, Hero, Grid Card và Breakpoints chuẩn trước khi code.</p>
              </div>
            </div>
            <div class="col-3 col-md-6 col-sm-12">
              <div class="pipeline-step">
                <span class="pipeline-num">STEP 02</span>
                <h4>Thiết lập Design Tokens</h4>
                <p>Khai báo bảng màu Sáng/Tối, hệ thống chữ và đổ bóng nhất quán bằng CSS Variables.</p>
              </div>
            </div>
            <div class="col-3 col-md-6 col-sm-12">
              <div class="pipeline-step">
                <span class="pipeline-num">STEP 03</span>
                <h4>Đóng gói Vue 3 Component</h4>
                <p>Tách riêng Navbar, ProjectCard, FilterPanel, Modal và kết nối dữ liệu reactive mượt mà.</p>
              </div>
            </div>
            <div class="col-3 col-md-6 col-sm-12">
              <div class="pipeline-step">
                <span class="pipeline-num">STEP 04</span>
                <h4>Checklist & Mentor Review</h4>
                <p>Kiểm thử Responsive đa màn hình, khả năng truy cập và nhận nhận xét trực tiếp từ Mentor.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Phần 2: Các dự án được thực hành nhiều nhất -->
    <section id="xem-nhieu-nhat" class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">Cộng đồng yêu thích</span>
            <h2 class="section-title">Các dự án được xem nhiều nhất</h2>
            <p class="section-subtitle">
              Những đề tài được học viên lựa chọn luyện tập và tham khảo kiến trúc giao diện nhiều nhất tại WebCraft.
            </p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" @click="$emit('change-page', 'category')">
            Mở thư viện dự án →
          </button>
        </div>

        <div class="grid-12">
          <div v-for="project in popularProjects" :key="project.id" class="col-4 col-md-6 col-sm-12">
            <ProjectCard
              :project="project"
              :is-saved="savedIds.includes(project.id)"
              @view-detail="$emit('open-project', $event)"
              @open-booking="$emit('open-booking', $event)"
              @toggle-save="$emit('toggle-save', $event)"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Lịch Workshop sắp diễn ra -->
    <section id="lich-workshop" class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">Live Studio Sessions</span>
            <h2 class="section-title">Lịch Workshop thực hành sắp diễn ra</h2>
            <p class="section-subtitle">
              Đăng ký tham gia trực tiếp tại xưởng Quận 1 hoặc phòng Live Coding Online cùng các Mentor Frontend.
            </p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" @click="$emit('change-page', 'workshop')">
            Xem lộ trình & Mentor →
          </button>
        </div>

        <div class="grid-12">
          <div v-for="session in WORKSHOP_SESSIONS" :key="session.id" class="col-4 col-md-6 col-sm-12">
            <article class="session-card">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap">
                <span class="badge badge-cyan">{{ session.format }}</span>
                <span class="badge badge-neutral">{{ session.level }}</span>
              </div>

              <h3 style="margin: 0; font-family: var(--font-display); font-size: 17px; font-weight: 700; line-height: 1.4">
                {{ session.title }}
              </h3>

              <div style="font-size: 13.5px; color: var(--text-secondary)">
                <div><strong>Thời gian:</strong> {{ session.date }}</div>
                <div style="margin-top: 4px"><strong>Mentor hướng dẫn:</strong> {{ session.mentor }}</div>
              </div>

              <div style="margin-top: auto">
                <div style="display: flex; justify-content: space-between; font-size: 12px; color: var(--text-muted); margin-bottom: 6px">
                  <span>Số chỗ đã đăng ký</span>
                  <strong style="color: var(--text-main)">{{ session.takenSeats }} / {{ session.totalSeats }} chỗ</strong>
                </div>
                <div class="seat-bar-bg">
                  <div class="seat-bar-fill" :style="{ width: `${Math.round((session.takenSeats / session.totalSeats) * 100)}%` }" />
                </div>
              </div>

              <button
                type="button"
                class="btn btn-primary btn-sm"
                style="width: 100%"
                @click="$emit('open-booking', session.projectId)"
              >
                Giữ chỗ tham gia
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Bottom Studio CTA Banner -->
    <section class="page-section" style="padding-bottom: 12px">
      <div class="container">
        <div class="cta-banner">
          <div class="cta-banner-inner">
            <div style="max-width: 600px">
              <span class="badge badge-cyan" style="margin-bottom: 12px">Sẵn sàng bắt đầu?</span>
              <h2 style="margin: 0 0 10px; font-family: var(--font-display); font-size: clamp(24px, 3vw, 34px); font-weight: 800; line-height: 1.2">
                Trải nghiệm 1 buổi thực hành miễn phí tại WebCraft Studio
              </h2>
              <p style="margin: 0; font-size: 15px; color: #cbd5e1">
                Chọn đề tài bạn yêu thích, mang laptop đến không gian xưởng hoặc tham gia Online để tự tay dựng nên website đầu tiên chuẩn mực.
              </p>
            </div>
            <div style="display: flex; flex-wrap: wrap; gap: 12px">
              <button type="button" class="btn btn-primary btn-lg" @click="$emit('open-booking')">
                Đăng ký giữ chỗ ngay
              </button>
              <button
                type="button"
                class="btn btn-outline btn-lg"
                style="background: rgba(255, 255, 255, 0.08); color: #ffffff; border-color: rgba(255, 255, 255, 0.24)"
                @click="$emit('change-page', 'category')"
              >
                Duyệt kho dự án
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import HeroBanner from '@/components/HeroBanner.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import { PROJECTS, WORKSHOP_SESSIONS } from '@/data/projects'

defineProps({
  savedIds: { type: Array, default: () => [] },
})

defineEmits(['change-page', 'open-project', 'open-booking', 'toggle-save'])

const newestProjects = computed(() => PROJECTS.filter((p) => p.isNew).slice(0, 3))
const popularProjects = computed(() => PROJECTS.filter((p) => p.isPopular).slice(0, 3))
</script>
