<script setup>
import AccountAction from '@/components/AccountAction.vue'
import { computed, ref } from 'vue'
import { PROJECTS, WORKSHOP_SESSIONS } from '@/data/projects'

defineProps({ theme: { type: String, required: true } })
defineEmits(['toggle-theme'])

const mentor = ref('')
const mentors = [...new Set(WORKSHOP_SESSIONS.map((session) => session.mentor))]
const sessions = computed(() => WORKSHOP_SESSIONS.filter((session) => !mentor.value || session.mentor === mentor.value))
const taken = WORKSHOP_SESSIONS.reduce((sum, session) => sum + session.takenSeats, 0)
const capacity = WORKSHOP_SESSIONS.reduce((sum, session) => sum + session.totalSeats, 0)
const occupancy = capacity ? Math.round(100 * taken / capacity) : 0
const levels = [...new Set(PROJECTS.map((project) => project.level))].map((label) => ({
  label,
  count: PROJECTS.filter((project) => project.level === label).length,
}))
</script>

<template>
  <header class="navbar-wrap">
    <div class="container navbar-inner">
      <div class="brand-text">
        <div class="brand-name-row"><span class="brand-name">WebCraft</span><span class="brand-tag">LAB</span></div>
        <span class="brand-sub">Quản trị xưởng</span>
      </div>
      <div class="nav-actions">
        <button type="button" class="btn-icon" :aria-label="theme === 'dark' ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối'" @click="$emit('toggle-theme')">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="9" /><path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z" />
          </svg>
        </button>
        <RouterLink to="/" class="btn btn-outline">Về trang chủ <span aria-hidden="true">↗</span></RouterLink>
      </div>
    </div>
  </header>

  <main class="container dashboard">
    <div class="dashboard-heading">
      <h1 class="section-title">Tổng quan xưởng</h1>
      <AccountAction class="btn btn-outline btn-sm" />
    </div>
    <div class="grid-12">
      <section class="panel bookings col-6 col-md-12" aria-labelledby="bookings-heading">
        <h2 id="bookings-heading">Tình hình đặt chỗ</h2>
        <div class="booking-summary">
          <div class="ring" :style="{ '--occupied': occupancy + '%' }">
            <div><strong>{{ occupancy }}%</strong><small>Lấp đầy</small></div>
          </div>
          <dl class="seat-totals">
            <dt>Đã đặt</dt><dd>{{ taken }} chỗ</dd>
            <dt>Còn trống</dt><dd>{{ capacity - taken }} chỗ</dd>
          </dl>
        </div>
      </section>

      <section class="panel col-6 col-md-12" aria-labelledby="projects-heading">
        <div class="panel-heading">
          <h2 id="projects-heading">Thư viện dự án</h2>
          <span class="badge badge-neutral">{{ PROJECTS.length }} dự án</span>
        </div>
        <dl class="levels">
          <div v-for="level in levels" :key="level.label">
            <dt>{{ level.label }}</dt>
            <dd><meter :value="level.count" :max="PROJECTS.length" :aria-label="level.label" />{{ level.count }}</dd>
          </div>
        </dl>
        <p v-if="!levels.length">Chưa có dự án.</p>
      </section>

      <section class="panel col-12 schedule" aria-labelledby="schedule-heading">
        <div class="panel-heading">
          <h2 id="schedule-heading">Lịch workshop</h2>
          <div>
            <label for="admin-mentor">Mentor</label>
            <select id="admin-mentor" v-model="mentor" class="sort-select">
              <option value="">Tất cả mentor</option>
              <option v-for="name in mentors" :key="name" :value="name">{{ name }}</option>
            </select>
          </div>
        </div>
        <table aria-labelledby="schedule-heading">
          <thead><tr><th scope="col">Buổi thực hành</th><th scope="col">Mentor</th><th scope="col">Chỗ đã đặt</th></tr></thead>
          <tbody>
            <tr v-for="session in sessions" :key="session.id">
              <th scope="row">{{ session.title }}<small>{{ session.date }}</small></th>
              <td>{{ session.mentor }}</td>
              <td><span class="mono">{{ session.takenSeats }} / {{ session.totalSeats }}</span></td>
            </tr>
          </tbody>
        </table>
        <p v-if="!sessions.length">Chưa có buổi workshop.</p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.navbar-inner { max-width: 1260px; }
.dashboard { padding-block: 36px 56px; }
.dashboard-heading { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 24px; }
.panel {
  min-width: 0;
  padding: clamp(18px, 2.5vw, 32px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  background: var(--bg-surface);
  box-shadow: var(--shadow-soft);
}
h2 { margin: 0; font: 700 20px/1.4 var(--font-display); }
.panel-heading, .booking-summary, .levels div, .levels dd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.panel-heading { flex-wrap: wrap; }
.bookings { background: #202556; color: #f8fafc; }
.booking-summary { justify-content: flex-start; gap: clamp(20px, 4vw, 56px); margin-top: 22px; }
.ring {
  display: grid;
  place-items: center;
  flex: none;
  width: clamp(110px, 12vw, 144px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(from -90deg, #a5b4fc var(--occupied), #3e4372 0);
}
.ring div {
  display: grid;
  align-content: center;
  width: 82%;
  aspect-ratio: 1;
  background: #202556;
  border-radius: 50%;
  text-align: center;
}
.ring strong { font: 700 clamp(26px, 3vw, 36px)/1.2 var(--font-display); }
.ring small, .seat-totals dt { color: #d1d7f2; font-size: 13px; }
.seat-totals, dd { margin: 0; }
.seat-totals dd { font: 600 20px/1.5 var(--font-display); }
.seat-totals dd + dt { margin-top: 12px; }
.levels { display: grid; gap: 16px; margin: 26px 0 0; }
.levels dd { flex: 1; font-family: var(--font-mono); }
.levels dt { width: 82px; color: var(--text-secondary); }
meter { appearance: none; flex: 1; min-width: 0; width: 0; height: 8px; border: 0; border-radius: 8px; background: var(--bg-soft); }
meter::-webkit-meter-bar { background: var(--bg-soft); border: 0; height: 8px; }
meter::-webkit-meter-optimum-value { background: var(--brand-primary); border-radius: 8px; }
meter::-moz-meter-bar { background: var(--brand-primary); border-radius: 8px; }
.schedule label, small { font-size: 13px; }
.schedule select { margin-left: 6px; min-height: 44px; }
.schedule select:focus-visible { outline: 2px solid var(--brand-primary); outline-offset: 2px; }
table { width: 100%; border-collapse: collapse; margin-top: 20px; text-align: left; }
thead { background: var(--bg-soft); color: var(--text-secondary); font-size: 13px; }
th, td { padding: 14px 12px; }
tbody th { width: 60%; font-weight: 600; }
tbody tr + tr { border-top: 1px solid var(--border-subtle); }
tbody small { display: block; margin-top: 4px; font-weight: 400; color: var(--text-secondary); }
td:last-child { white-space: nowrap; }
@media (max-width: 600px) {
  .navbar-inner { gap: 8px; }
  .navbar-inner .btn-outline { padding-inline: 8px; font-size: 13px; }
  .schedule { padding-inline: 12px; }
  .schedule .panel-heading { padding-inline: 4px; }
  th, td { padding: 12px 4px; font-size: 12px; }
  tbody th { width: 49%; }
  tbody small { font-size: 12px; }
}
</style>
