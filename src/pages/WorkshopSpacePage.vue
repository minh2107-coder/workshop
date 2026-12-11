<template>
  <div>
    <!-- Header Giới thiệu Không gian Xưởng -->
    <div class="page-header-band">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <RouterLink to="/">Trang chủ</RouterLink>
          <span>/</span>
          <strong style="color: var(--text-main)">Không gian xưởng & Lộ trình</strong>
        </nav>

        <div class="grid-12" style="align-items: center">
          <div class="col-7 col-md-12">
            <span class="section-kicker">WebCraft Studio · Quận 1 & Online</span>
            <h1 class="section-title" style="font-size: clamp(28px, 3.2vw, 40px)">
              Không gian rèn luyện tay nghề xây dựng website thực tế
            </h1>
            <p class="section-subtitle" style="max-width: 600px">
              Chúng tôi xây dựng WebCraft như một studio thu nhỏ: có bàn làm việc chung, màn hình kiểm thử đa thiết bị, bộ đề tài chuẩn sản phẩm và đội ngũ Mentor trực tiếp góp ý code.
            </p>
          </div>
          <div class="col-5 col-md-12">
            <div class="hero-metrics">
              <div>
                <span class="hero-metric-val">2.400+</span>
                <span class="hero-metric-label">Học viên đã thực hành</span>
              </div>
              <div>
                <span class="hero-metric-val">3 Track</span>
                <span class="hero-metric-label">Từ cơ bản đến UI Kit</span>
              </div>
              <div>
                <span class="hero-metric-val">96%</span>
                <span class="hero-metric-label">Hoàn thành Portfolio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 3 Lộ trình thực hành tại xưởng -->
    <section class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">Lộ trình đề xuất</span>
            <h2 class="section-title">3 Chặng phát triển kỹ năng giao diện Web</h2>
            <p class="section-subtitle">
              Lựa chọn lộ trình phù hợp với xuất phát điểm của bạn để thực hành có hệ thống.
            </p>
          </div>
          <PracticeAction class="btn btn-primary btn-sm" @book="$emit('open-booking', 'workshop-intro')">
            Đăng ký tư vấn lộ trình
          </PracticeAction>
        </div>

        <div class="grid-12">
          <div v-for="track in WORKSHOP_TRACKS" :key="track.step" class="col-4 col-md-12">
            <div class="bento-card">
              <div>
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px">
                  <span class="badge badge-primary mono">{{ track.step }}</span>
                  <span style="font-size: 12px; color: var(--text-muted)">{{ track.duration }}</span>
                </div>
                <h3>{{ track.title }}</h3>
                <p style="margin-bottom: 16px">{{ track.desc }}</p>
              </div>

              <div class="bento-visual-box">
                <div style="font-size: 11.5px; font-weight: 700; color: var(--text-muted); margin-bottom: 8px; text-transform: uppercase">
                  Sản phẩm đầu ra
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 6px">
                  <span v-for="out in track.outcomes" :key="out" class="card-spec-tag">{{ out }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Đội ngũ Mentor hướng dẫn -->
    <section class="page-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-kicker">Đội ngũ đồng hành</span>
            <h2 class="section-title">Mentor trực tiếp review code tại xưởng</h2>
            <p class="section-subtitle">
              Các kỹ sư Frontend và nhà thiết kế sản phẩm giàu kinh nghiệm thực chiến trực tiếp hướng dẫn từng buổi Lab.
            </p>
          </div>
        </div>

        <div class="grid-12">
          <div v-for="mentor in WORKSHOP_MENTORS" :key="mentor.name" class="col-4 col-md-6 col-sm-12">
            <article class="bento-card">
              <div>
                <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px">
                  <div class="instructor-avatar" style="width: 52px; height: 52px; font-size: 16px">
                    {{ mentor.initials }}
                  </div>
                  <div>
                    <h3 style="margin: 0; font-size: 18px">{{ mentor.name }}</h3>
                    <span style="font-size: 12.5px; color: var(--brand-primary); font-weight: 600">{{ mentor.role }}</span>
                  </div>
                </div>
                <p style="margin-bottom: 18px">{{ mentor.bio }}</p>
              </div>
              <div style="display: flex; flex-wrap: wrap; gap: 6px">
                <span v-for="tag in mentor.tags" :key="tag" class="card-spec-tag">{{ tag }}</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <!-- Lịch Workshop & FAQ Accordion -->
    <section class="page-section">
      <div class="container">
        <div class="grid-12-lg">
          <div class="col-6 col-md-12">
            <span class="section-kicker">Buổi Lab sắp mở</span>
            <h2 class="section-title" style="margin-bottom: 20px">Lịch sinh hoạt tuần này</h2>
            <div style="display: flex; flex-direction: column; gap: 14px">
              <p v-if="!openWorkshopSessions.length">Chưa có buổi workshop sắp tới.</p>
              <div v-for="session in openWorkshopSessions" :key="session.id" class="session-card">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap">
                  <span class="badge badge-cyan">{{ session.format }}</span>
                  <span class="mono" style="font-size: 12px; color: var(--text-muted)">
                    Còn {{ session.totalSeats - session.takenSeats }} chỗ
                  </span>
                </div>
                <strong style="font-family: var(--font-display); font-size: 16px">{{ session.title }}</strong>
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap">
                  <span style="font-size: 13px; color: var(--text-secondary)">{{ session.date }} · Mentor {{ session.mentor }}</span>
                  <PracticeAction class="btn btn-primary btn-sm" v-if="session.projectId" :disabled="session.takenSeats >= session.totalSeats" @book="$emit('open-booking', session.projectId, session.id)">
                    {{ session.takenSeats >= session.totalSeats ? 'Đã hết chỗ' : 'Giữ chỗ' }}
                  </PracticeAction>
                </div>
              </div>
            </div>
          </div>

          <div class="col-6 col-md-12">
            <span class="section-kicker">Giải đáp nhanh</span>
            <h2 class="section-title" style="margin-bottom: 20px">Câu hỏi thường gặp</h2>
            <div style="display: flex; flex-direction: column; gap: 12px">
              <div
                v-for="(faq, idx) in WORKSHOP_FAQS"
                :key="faq.q"
                class="faq-item"
                :class="{ open: openFaqIndex === idx }"
              >
                <button type="button" class="faq-trigger" @click="toggleFaq(idx)">
                  <span>{{ faq.q }}</span>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    :style="{ transform: openFaqIndex === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease', flexShrink: 0 }"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                <div v-if="openFaqIndex === idx" class="faq-body">
                  {{ faq.a }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import PracticeAction from '@/components/PracticeAction.vue'
import { ref } from 'vue'
import { WORKSHOP_FAQS, WORKSHOP_MENTORS, openWorkshopSessions, WORKSHOP_TRACKS } from '@/data/projects'

defineEmits(['open-booking'])

const openFaqIndex = ref(0)

function toggleFaq(idx) {
  openFaqIndex.value = openFaqIndex.value === idx ? -1 : idx
}
</script>
