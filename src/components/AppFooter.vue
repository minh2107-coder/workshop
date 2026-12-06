<template>
  <footer class="site-footer">
    <div class="container">
      <div class="grid-12">
        <!-- Cột 1: Giới thiệu WebCraft Studio -->
        <div class="col-4 col-md-12">
          <div class="brand-logo" @click="$emit('change-page', 'home')">
            <span class="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="M3 9h18" />
                <path d="M9.5 13.5 7.5 15.5l2 2" />
                <path d="m14.5 13.5 2 2-2 2" />
              </svg>
            </span>
            <div class="brand-text">
              <span class="brand-name" style="color: #ffffff">WebCraft Studio</span>
              <span class="brand-sub" style="color: #94a3b8">Xưởng Thực Hành Website</span>
            </div>
          </div>

          <p class="footer-desc">
            Không gian thực hành thiết kế giao diện & lập trình website theo chuẩn Product Studio.
            Mỗi tuần một đề tài thực tế, review 1:1 cùng Mentor.
          </p>

          <form class="footer-newsletter" @submit.prevent="submitNewsletter">
            <input
              v-model="newsletterEmail"
              type="email"
              placeholder="Nhận đề tài UI mới hàng tuần..."
              aria-label="Email nhận bản tin xưởng"
              required
            />
            <button type="submit" class="btn btn-primary btn-sm">Đăng ký</button>
          </form>
        </div>

        <!-- Cột 2: Điều hướng -->
        <div class="col-2 col-md-4 col-sm-6">
          <h4 class="footer-title">Khám phá</h4>
          <ul class="footer-links">
            <li><button type="button" @click="$emit('change-page', 'home')">Trang chủ</button></li>
            <li><button type="button" @click="$emit('change-page', 'category')">Thư viện dự án</button></li>
            <li><button type="button" @click="$emit('change-page', 'workshop')">Không gian xưởng</button></li>
            <li><button type="button" @click="$emit('open-booking')">Đặt lịch trải nghiệm</button></li>
          </ul>
        </div>

        <!-- Cột 3: Chủ đề thực hành -->
        <div class="col-3 col-md-4 col-sm-6">
          <h4 class="footer-title">Nhóm đề tài Website</h4>
          <ul class="footer-links">
            <li><button type="button" @click="$emit('filter-category', 'Thương mại điện tử')">Thương mại điện tử</button></li>
            <li><button type="button" @click="$emit('filter-category', 'Dashboard & Quản trị')">Dashboard & SaaS UI</button></li>
            <li><button type="button" @click="$emit('filter-category', 'Landing Page')">Landing Page Bento</button></li>
            <li><button type="button" @click="$emit('filter-category', 'Portfolio & Blog')">Portfolio, Blog & LMS</button></li>
          </ul>
        </div>

        <!-- Cột 4: Thông tin không gian xưởng -->
        <div class="col-3 col-md-4 col-sm-12">
          <h4 class="footer-title">Studio & Liên hệ</h4>
          <div class="footer-contact-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" style="flex-shrink: 0; margin-top: 2px">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>Tầng 4, Không gian Sáng tạo Công nghệ, Quận 1, TP.HCM</span>
          </div>
          <div class="footer-contact-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" style="flex-shrink: 0; margin-top: 2px">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span>Thứ 2 – Chủ Nhật: 08:30 – 21:00</span>
          </div>
          <div class="footer-contact-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" style="flex-shrink: 0; margin-top: 2px">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>0909 456 789 (Hỗ trợ thực hành)</span>
          </div>
          <div class="footer-contact-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" stroke-width="2" style="flex-shrink: 0; margin-top: 2px">
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <span>hello@webcraft.studio</span>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 WebCraft Studio — Xưởng thực hành Thiết kế & Lập trình Website.</span>
        <span class="mono" style="font-size: 12px">Vue 3 · CSS Grid 12-Col · Design Tokens</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['change-page', 'open-booking', 'filter-category', 'notify'])

const newsletterEmail = ref('')

function submitNewsletter() {
  if (!newsletterEmail.value.trim()) return
  emit('notify', `Đã đăng ký nhận đề tài UI hàng tuần cho ${newsletterEmail.value}`)
  newsletterEmail.value = ''
}
</script>
