<script setup>
import AdminWorkshopSchedule from '@/components/AdminWorkshopSchedule.vue'
import AdminProjectManager from '@/components/AdminProjectManager.vue'
import NavbarTop from '@/components/NavbarTop.vue'
import { computed, ref } from 'vue'
import { apiRequest } from '@/api'
import { PROJECTS, WORKSHOP_SESSIONS, loadCatalog } from '@/data/projects'

defineProps({ theme: { type: String, required: true } })
defineEmits(['toggle-theme'])

const tabs = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'projects', label: 'Quản lý dự án' },
  { id: 'schedule', label: 'Lịch workshop' },
  { id: 'roster', label: 'Học viên' },
]
const activeTab = ref('overview')
const tabButtons = ref([])

function focusTab(index) {
  const next = (index + tabs.length) % tabs.length
  activeTab.value = tabs[next].id
  tabButtons.value[next]?.focus()
}

function onTabKey(event, index) {
  const targets = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }
  if (!(event.key in targets)) return
  event.preventDefault()
  focusTab(targets[event.key])
}

const scheduled = computed(() => WORKSHOP_SESSIONS.filter(s => s.status !== 'cancelled'))
const taken = computed(() => scheduled.value.reduce((sum, session) => sum + session.takenSeats, 0))
const capacity = computed(() => scheduled.value.reduce((sum, session) => sum + session.totalSeats, 0))
const occupancy = computed(() => capacity.value ? Math.round(100 * taken.value / capacity.value) : 0)

const sessionId = ref('')
const attendees = ref([])
const rosterError = ref('')
const loadingRoster = ref(false)
let rosterRequest = 0
function scheduleChanged(session) {
  if (sessionId.value !== session.id) return
  if (session.status === 'cancelled') sessionId.value = ''
  loadRoster()
}
async function loadRoster() {
  const revision = ++rosterRequest
  attendees.value = []
  rosterError.value = ''
  loadingRoster.value = Boolean(sessionId.value)
  if (!sessionId.value) return
  try {
    const [rows] = await Promise.all([
      apiRequest('admin/workshop-sessions/' + encodeURIComponent(sessionId.value) + '/bookings'),
      loadCatalog(true),
    ])
    if (revision === rosterRequest) attendees.value = rows
  } catch (error) {
    if (revision === rosterRequest) rosterError.value = error.message
  } finally {
    if (revision === rosterRequest) loadingRoster.value = false
  }
}
const levels = computed(() => [...new Set(PROJECTS.map((project) => project.level))].map((label) => ({
  label,
  count: PROJECTS.filter((project) => project.level === label).length,
})))
</script>

<template>
  <NavbarTop :theme="theme" @toggle-theme="$emit('toggle-theme')" />

  <main class="container dashboard">
    <h1 class="section-title dashboard-heading">Quản trị xưởng</h1>

    <div class="admin-tabs" role="tablist" aria-label="Khu vực quản lý xưởng">
      <button
        v-for="(tab, index) in tabs"
        :id="'admin-tab-' + tab.id"
        :key="tab.id"
        ref="tabButtons"
        class="admin-tab"
        type="button"
        role="tab"
        :aria-selected="activeTab === tab.id"
        :aria-controls="'admin-panel-' + tab.id"
        :tabindex="activeTab === tab.id ? 0 : -1"
        @click="activeTab = tab.id"
        @keydown="onTabKey($event, index)"
      >{{ tab.label }}</button>
    </div>

    <div
      v-show="activeTab === 'overview'"
      id="admin-panel-overview"
      class="grid-12"
      role="tabpanel"
      aria-labelledby="admin-tab-overview"
    >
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
    </div>

    <div
      v-show="activeTab === 'projects'"
      id="admin-panel-projects"
      class="grid-12"
      role="tabpanel"
      aria-labelledby="admin-tab-projects"
    >
      <AdminProjectManager />
    </div>

    <div
      v-show="activeTab === 'schedule'"
      id="admin-panel-schedule"
      class="grid-12"
      role="tabpanel"
      aria-labelledby="admin-tab-schedule"
    >
      <AdminWorkshopSchedule @changed="scheduleChanged" />
    </div>

    <div
      v-show="activeTab === 'roster'"
      id="admin-panel-roster"
      class="grid-12"
      role="tabpanel"
      aria-labelledby="admin-tab-roster"
    >
      <section class="panel col-12 roster" aria-labelledby="roster-heading">
        <h2 id="roster-heading">Danh sách học viên theo buổi</h2>
        <label for="roster-session" class="form-label">Buổi thực hành</label>
        <select id="roster-session" v-model="sessionId" class="form-select" @change="loadRoster">
          <option value="">Chọn buổi để xem học viên</option>
          <option v-for="s in scheduled" :key="s.id" :value="s.id">{{ s.title }} · {{ s.date }}</option>
        </select>
        <template v-if="sessionId">
          <p v-if="loadingRoster" role="status">Đang tải danh sách…</p>
          <p v-else-if="rosterError" role="alert">{{ rosterError }}</p>
          <p v-else-if="!attendees.length">Chưa có học viên đăng ký qua hệ thống cho buổi này.</p>
          <table v-else aria-labelledby="roster-heading">
            <thead><tr><th scope="col">Họ tên</th><th scope="col">Liên hệ</th><th scope="col">Hình thức học</th></tr></thead>
            <tbody><tr v-for="row in attendees" :key="row.id">
              <th scope="row">{{ row.name }}</th><td>{{ row.contact }}</td><td>{{ row.format }}</td>
            </tr></tbody>
          </table>
          <button type="button" class="btn btn-outline" :disabled="loadingRoster" @click="loadRoster">Tải lại danh sách</button>
        </template>
      </section>
    </div>
  </main>
</template>

<style scoped>
.dashboard { padding-block: 36px 56px; }
.dashboard-heading { margin-bottom: 20px; }
.admin-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 24px;
  padding: 4px;
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-sm);
  background: var(--bg-soft);
}
.admin-tab {
  min-height: 40px;
  padding: 8px 16px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--text-secondary);
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease;
}
.admin-tab:hover { color: var(--text-main); }
.admin-tab[aria-selected="true"] {
  background: var(--bg-surface);
  color: var(--text-main);
  box-shadow: var(--shadow-xs);
}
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
.bookings { background: var(--bg-surface); color: var(--text-main); border-top: 4px solid var(--brand-primary); }
.booking-summary { justify-content: flex-start; gap: clamp(20px, 4vw, 56px); margin-top: 22px; }
.ring {
  display: grid;
  place-items: center;
  flex: none;
  width: clamp(110px, 12vw, 144px);
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(from -90deg, var(--brand-primary) var(--occupied), var(--bg-soft) 0);
}
.ring div {
  display: grid;
  align-content: center;
  width: 82%;
  aspect-ratio: 1;
  background: var(--bg-surface);
  border-radius: 50%;
  text-align: center;
}
.ring strong { font: 700 clamp(26px, 3vw, 36px)/1.2 var(--font-display); }
.ring small, .seat-totals dt { color: var(--text-secondary); font-size: 13px; }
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
.roster label, .roster button { margin-top: 16px; }
.roster select, .roster button { min-height: 44px; }
.roster th, .roster td { width: auto; white-space: normal; overflow-wrap: anywhere; }
table { width: 100%; border-collapse: collapse; margin-top: 20px; text-align: left; }
thead { background: var(--bg-soft); color: var(--text-secondary); font-size: 13px; }
th, td { padding: 14px 12px; }
tbody th { width: 60%; font-weight: 600; }
tbody tr + tr { border-top: 1px solid var(--border-subtle); }
tbody small { display: block; margin-top: 4px; font-weight: 400; color: var(--text-secondary); }
td:last-child { white-space: nowrap; }
@media (max-width: 600px) {
  .admin-tabs { flex-wrap: nowrap; overflow-x: auto; }
  .admin-tab { padding: 8px 12px; font-size: 13px; }
  th, td { padding: 12px 4px; font-size: 12px; }
  tbody th { width: 49%; }
  tbody small { font-size: 12px; }
}
</style>
