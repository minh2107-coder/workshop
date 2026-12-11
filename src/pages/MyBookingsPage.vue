<script setup>
import { onMounted, ref } from 'vue'
import { apiRequest } from '@/api'
import { PROJECTS, WORKSHOP_SESSIONS, loadCatalog } from '@/data/projects'

const bookings = ref([])
const loading = ref(true)
const loadError = ref('')
const notice = ref('')
const cancelId = ref('')
const saving = ref(false)

async function load() {
  loading.value = true
  loadError.value = ''
  try {
    bookings.value = await apiRequest('bookings/mine')
  } catch (error) {
    loadError.value = error.message
  } finally {
    loading.value = false
  }
}

function title(row) {
  return WORKSHOP_SESSIONS.find(s => s.id === row.sessionId)?.title ||
    row.projectTitle || PROJECTS.find(p => p.id === row.projectId)?.title || 'Tư vấn lộ trình'
}

async function cancel(row) {
  if (saving.value) return
  saving.value = true
  notice.value = ''
  try {
    const result = await apiRequest('bookings/' + encodeURIComponent(row.id), {}, 'DELETE')
    Object.assign(row, result)
    cancelId.value = ''
    notice.value = 'Đã hủy đăng ký.'
    await loadCatalog(true)
  } catch (error) {
    notice.value = error.message
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>

<template>
  <section class="container page-section schedule-page" aria-labelledby="my-schedule">
    <h1 id="my-schedule" class="section-title">Lịch của tôi</h1>
    <p v-if="loading" role="status">Đang tải lịch…</p>
    <div v-else-if="loadError" role="alert">
      <p>{{ loadError }}</p><button type="button" class="btn btn-outline" @click="load">Thử lại</button>
    </div>
    <div v-else-if="!bookings.length" class="session-card">
      <p>Bạn chưa đăng ký buổi thực hành nào.</p>
      <RouterLink class="btn btn-primary" to="/#lich-workshop">Xem lịch workshop</RouterLink>
    </div>
    <ul v-else class="booking-list">
      <li v-for="row in bookings" :key="row.id" class="session-card">
        <div>
          <span class="badge" :class="row.status === 'cancelled' ? 'badge-neutral' : 'badge-cyan'">
            {{ row.cancelledBy === 'admin' ? 'Buổi học đã được xưởng hủy' : row.status === 'cancelled' ? 'Đã hủy' : row.sessionId ? 'Đã giữ chỗ' : 'Chưa xếp lịch' }}
          </span>
          <h2>{{ title(row) }}</h2>
          <p>{{ WORKSHOP_SESSIONS.find(s => s.id === row.sessionId)?.date }} {{ row.sessionId ? '·' : '' }} {{ row.format }}</p>
        </div>
        <div v-if="row.status !== 'cancelled'" class="booking-actions">
          <template v-if="cancelId === row.id">
            <span>Hủy đăng ký này?</span>
            <button type="button" class="btn btn-outline" :disabled="saving" @click="cancelId = ''">Giữ lại</button>
            <button type="button" class="btn btn-primary" :disabled="saving" @click="cancel(row)">Xác nhận hủy</button>
          </template>
          <button v-else type="button" class="btn btn-outline" :disabled="saving" @click="cancelId = row.id">Hủy đăng ký</button>
        </div>
      </li>
    </ul>
    <p role="status">{{ notice }}</p>
  </section>
</template>

<style scoped>
.schedule-page { max-width: 920px; }
.booking-list { display: grid; gap: 16px; padding: 0; list-style: none; }
.session-card { align-items: flex-start; }
h2 { margin: 10px 0 4px; font: 700 18px/1.4 var(--font-display); }
p { color: var(--text-secondary); }
.booking-actions { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.btn { min-height: 44px; }
</style>
