<script setup>
import { computed, nextTick, ref } from 'vue'
import { apiRequest } from '@/api'
import { PROJECTS, WORKSHOP_MENTORS, WORKSHOP_SESSIONS, loadCatalog } from '@/data/projects'
import { workshopFormatOptions } from '../../shared/workshopFormats.js'

const emit = defineEmits(['changed'])
const mentorFilter = ref('')
const sessions = computed(() => WORKSHOP_SESSIONS.filter(s => !mentorFilter.value || s.mentorId === mentorFilter.value))
const original = ref(null)
const form = ref(null)
const titleInput = ref(null)
const createButton = ref(null)
const busy = ref(false)
const error = ref('')
const notice = ref('')
let trigger

async function edit(session, event) {
  trigger = event.currentTarget
  original.value = session && { ...session }
  const formats = workshopFormatOptions(session)
  form.value = {
    title: session?.title ?? '', projectId: session?.projectId ?? '', mentorId: session?.mentorId ?? '',
    startsAt: session?.startsAt?.slice(0, 16) ?? '', endsAt: session?.endsAt?.slice(0, 16) ?? '',
    format: session?.format ?? formats[0], totalSeats: session?.totalSeats ?? 1,
  }
  error.value = notice.value = ''
  await nextTick()
  titleInput.value?.focus()
}

async function close() {
  form.value = original.value = null
  await nextTick()
  if (trigger?.isConnected && !trigger.disabled) trigger.focus()
  else createButton.value?.focus()
}

async function commit(method, session, body) {
  if (busy.value) return
  busy.value = true
  error.value = notice.value = ''
  try {
    const path = 'admin/workshop-sessions' + (session ? '/' + encodeURIComponent(session.id) : '')
    const saved = await apiRequest(path, body, method)
    const index = WORKSHOP_SESSIONS.findIndex(s => s.id === saved.id)
    if (index < 0) WORKSHOP_SESSIONS.push(saved)
    else WORKSHOP_SESSIONS.splice(index, 1, saved)
    if (mentorFilter.value && mentorFilter.value !== saved.mentorId) mentorFilter.value = ''
    notice.value = method === 'DELETE' ? 'Đã hủy buổi học.' : 'Đã lưu lịch workshop.'
    emit('changed', saved)
    busy.value = false
    await close()
  } catch (cause) {
    error.value = cause.message
    if (cause.status === 409) await loadCatalog(true)
  } finally {
    busy.value = false
  }
}

function save() {
  const body = { ...form.value }
  const session = original.value
  if (session) body.revision = session.revision ?? 0
  if (session?.date && !session.startsAt && !body.startsAt && !body.endsAt) {
    delete body.startsAt
    delete body.endsAt
  }
  return commit(session ? 'PATCH' : 'POST', session, body)
}

function cancel(session, event) {
  if (!window.confirm('Hủy buổi “' + session.title + '” và tất cả đăng ký còn hiệu lực của buổi này?')) return
  trigger = event.currentTarget
  return commit('DELETE', session, { revision: session.revision ?? 0 })
}
</script>

<template>
  <section class="panel col-12 workshop-schedule" aria-labelledby="schedule-heading">
    <header>
      <h2 id="schedule-heading">Lịch workshop</h2>
      <button ref="createButton" v-if="!form" class="btn btn-primary" type="button" :disabled="busy" @click="edit(null, $event)">Tạo buổi học</button>
    </header>

    <form v-if="form" @submit.prevent="save">
      <h3>{{ original ? 'Sửa buổi học' : 'Tạo buổi học' }}</h3>
      <fieldset :disabled="busy">
        <label class="wide">Tên buổi học<input ref="titleInput" v-model.trim="form.title" class="form-input" maxlength="160" required></label>
        <label>Dự án<select v-model="form.projectId" class="form-select" required>
          <option disabled value="">Chọn dự án</option>
          <option v-for="p in PROJECTS" :key="p.id" :value="p.id">{{ p.title }}</option>
        </select></label>
        <label>Mentor<select v-model="form.mentorId" class="form-select" required>
          <option disabled value="">Chọn mentor</option>
          <option v-for="m in WORKSHOP_MENTORS" :key="m.id" :value="m.id">{{ m.name }}</option>
        </select></label>
        <p v-if="original?.date && !original.startsAt" class="wide">Lịch hiện tại: {{ original.date }}. Để trống cả hai ô thời gian để giữ lịch này.</p>
        <label>Bắt đầu (giờ Việt Nam)<input v-model="form.startsAt" type="datetime-local" class="form-input" :required="!original?.date || !!original.startsAt || !!form.endsAt"></label>
        <label>Kết thúc (giờ Việt Nam)<input v-model="form.endsAt" type="datetime-local" class="form-input" :min="form.startsAt" :required="!original?.date || !!original.startsAt || !!form.startsAt"></label>
        <label>Hình thức học<select v-model="form.format" class="form-select" required>
          <option v-for="format in workshopFormatOptions(original)" :key="format" :value="format">{{ format }}</option>
        </select></label>
        <label>Số chỗ<input v-model.number="form.totalSeats" type="number" step="1" :min="Math.max(1, original?.takenSeats || 0)" class="form-input" required></label>
        <div class="actions wide">
          <button class="btn btn-primary" type="submit">Lưu buổi học</button>
          <button class="btn btn-outline" type="button" @click="close">Đóng</button>
        </div>
      </fieldset>
    </form>
    <p v-if="error" role="alert">{{ error }}</p>
    <p v-if="notice" role="status">{{ notice }}</p>
    <label class="filter">Lọc theo mentor
      <select v-model="mentorFilter" class="form-select">
        <option value="">Tất cả mentor</option>
        <option v-for="m in WORKSHOP_MENTORS" :key="m.id" :value="m.id">{{ m.name }}</option>
      </select>
    </label>
    <ul v-if="sessions.length">
      <li v-for="s in sessions" :key="s.id">
        <div>
          <strong>{{ s.title }}</strong>
          <span>{{ s.date }} · {{ s.mentor }}</span>
          <span>{{ s.format }} · {{ s.takenSeats }} / {{ s.totalSeats }} chỗ</span>
        </div>
        <span v-if="s.status === 'cancelled'" class="badge badge-neutral">Đã hủy</span>
        <div v-else class="actions">
          <button class="btn btn-outline" type="button" :disabled="busy || !!form" @click="edit(s, $event)">Sửa</button>
          <button class="btn btn-outline" type="button" :disabled="busy || !!form" @click="cancel(s, $event)">Hủy buổi</button>
        </div>
      </li>
    </ul>
    <p v-else>Chưa có buổi workshop phù hợp.</p>
  </section>
</template>

<style scoped>
header, li, .actions { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
h2 { margin: 0; font: 700 20px/1.4 var(--font-display); }
form { margin-block: 20px; padding: 16px; border-radius: var(--radius-md); background: var(--bg-soft); }
h3 { margin: 0 0 14px; }
fieldset { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; border: 0; margin: 0; padding: 0; min-width: 0; }
.wide { grid-column: 1 / -1; }
label { display: grid; gap: 5px; min-width: 0; font-weight: 600; }
.filter { margin-top: 16px; max-width: 320px; }
input, select, button { min-height: 44px; min-width: 0; }
ul { padding: 0; margin: 14px 0 0; list-style: none; }
li { padding-block: 14px; border-top: 1px solid var(--border-subtle); overflow-wrap: anywhere; }
li div > span { display: block; margin-top: 4px; color: var(--text-secondary); font-size: 14px; }
.actions { justify-content: flex-start; }
@media (max-width: 600px) { fieldset { grid-template-columns: minmax(0, 1fr); } }
</style>
