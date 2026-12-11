<template>
  <div v-if="open" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title" @click.self="!saving && $emit('close')">
    <div ref="modalPanelRef" class="modal-panel">
      <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 18px">
        <div>
          <span class="badge badge-primary" style="margin-bottom: 8px">WebCraft Studio · Đăng ký thực hành</span>
          <h2 id="booking-modal-title" style="margin: 0; font-family: var(--font-display); font-size: 22px; font-weight: 800">
            {{ submittedSuccess ? (isInquiry ? 'Đã gửi yêu cầu tư vấn' : 'Giữ chỗ thành công!') : 'Đăng ký thực hành' }}
          </h2>
        </div>
        <button type="button" class="btn-icon" aria-label="Đóng hộp thoại" :disabled="saving" @click="$emit('close')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <template v-if="!submittedSuccess">
        <form @submit.prevent="handleSubmit">
          <fieldset :disabled="saving" style="border: 0; padding: 0; margin: 0; min-width: 0">
          <div class="form-field">
            <label for="booking-project" class="form-label">Đề tài thực hành / Buổi Workshop</label>
            <select id="booking-project" v-model="form.projectId" class="form-select" required @change="chooseSession()">
              <option disabled value="">Chọn đề tài hoặc tư vấn lộ trình</option>
              <option value="workshop-intro">Buổi trải nghiệm Xưởng cuối tuần (Tư vấn lộ trình)</option>
              <option v-for="p in projects" :key="p.id" :value="p.id">
                {{ p.title }} ({{ p.level }} · {{ p.duration }})
              </option>
            </select>
          </div>

          <div v-if="sessions.length" class="form-field">
            <label for="booking-session" class="form-label">Buổi thực hành</label>
            <select id="booking-session" v-model="form.sessionId" class="form-select" required @change="chooseFormat()">
              <option disabled value="">{{ sessions.every(s => s.takenSeats >= s.totalSeats) ? 'Các buổi học đã hết chỗ' : 'Chọn buổi thực hành' }}</option>
              <option v-for="s in sessions" :key="s.id" :value="s.id" :disabled="s.takenSeats >= s.totalSeats">
                {{ s.title }} · {{ s.date }} · {{ s.takenSeats >= s.totalSeats ? 'Hết chỗ' : 'Còn ' + (s.totalSeats - s.takenSeats) + ' chỗ' }}
              </option>
            </select>
          </div>
          <p v-else-if="isInquiry" class="form-field">Yêu cầu tư vấn sẽ được ghi nhận để mentor liên hệ xếp lịch.</p>

          <div class="form-field">
            <label for="booking-format" class="form-label">Hình thức tham gia</label>
            <select id="booking-format" v-model="form.format" class="form-select" required :disabled="!formats.length">
              <option v-if="!formats.length" value="">Chọn buổi để xem hình thức</option>
              <option v-for="format in formats" :key="format" :value="format">{{ format }}</option>
            </select>
          </div>

          <div class="grid-12" style="gap: 12px">
            <div class="col-6 col-sm-12 form-field">
              <label for="booking-name" class="form-label">Họ và tên</label>
              <input
                id="booking-name"
                v-model.trim="form.name"
                type="text"
                class="form-input"
                placeholder="Nguyễn Minh Anh"
                autocomplete="name"
                minlength="2"
                maxlength="80"
                required
              />
            </div>

            <div class="col-6 col-sm-12 form-field">
              <label for="booking-contact" class="form-label">Email hoặc Zalo</label>
              <input
                id="booking-contact"
                v-model.trim="form.contact"
                type="text"
                class="form-input"
                placeholder="minhanh@email.com"
                autocomplete="email"
                minlength="6"
                maxlength="120"
                :aria-invalid="Boolean(contactError)"
                :aria-describedby="contactError ? 'booking-contact-error' : undefined"
                required
              />
              <p v-if="contactError" id="booking-contact-error" style="margin: 6px 0 0; font-size: 12px; color: #dc2626">
                {{ contactError }}
              </p>
            </div>
          </div>

          <div class="form-field">
            <label for="booking-level" class="form-label">Kinh nghiệm hiện tại</label>
            <select id="booking-level" v-model="form.experience" class="form-select">
              <option value="Mới làm quen HTML/CSS">Mới làm quen HTML/CSS</option>
              <option value="Đã biết cơ bản, muốn luyện Responsive & Vue 3">Đã biết cơ bản, muốn luyện Responsive &amp; Vue 3</option>
              <option value="Muốn nâng cấp tư duy UI & Design System">Muốn nâng cấp tư duy UI &amp; Design System</option>
            </select>
          </div>

          </fieldset>
          <p v-if="submitError" role="alert">{{ submitError }}</p>
          <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px">
            <button type="button" class="btn btn-outline" :disabled="saving" @click="$emit('close')">Hủy</button>
            <button type="submit" class="btn btn-primary" :disabled="saving || !canSubmit">{{ isInquiry ? 'Gửi yêu cầu tư vấn' : 'Xác nhận đăng ký' }}</button>
          </div>
        </form>
      </template>

      <template v-else>
        <div style="background: var(--bg-tint-emerald); border: 1px solid rgba(16, 185, 129, 0.3); border-radius: var(--radius-md); padding: 18px; margin-bottom: 18px">
          <div style="font-weight: 700; color: var(--brand-emerald); margin-bottom: 6px">
            Đã ghi nhận thông tin thực hành của {{ form.name }}!
          </div>
          <div style="font-size: 13.5px; color: var(--text-secondary)">
            <div><strong>Đề tài:</strong> {{ selectedTopicLabel }}</div>
            <div v-if="selectedSession"><strong>Buổi học:</strong> {{ selectedSession.title }} · {{ selectedSession.date }}</div>
            <div><strong>Hình thức:</strong> {{ form.format }}</div>
            <div><strong>Liên hệ:</strong> {{ form.contact }}</div>
          </div>
        </div>
        <p style="margin: 0 0 18px; font-size: 13.5px; color: var(--text-secondary)">
          <RouterLink to="/my-bookings" @click="$emit('close')">Xem lịch của tôi</RouterLink>
        </p>
        <div style="display: flex; justify-content: flex-end">
          <button type="button" class="btn btn-primary" @click="$emit('close')">Hoàn tất</button>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { apiRequest } from '@/api'
import { PROJECTS, openWorkshopSessions, loadCatalog } from '@/data/projects'
import { requestFormats, sessionFormats } from '../../shared/workshopFormats.js'

const props = defineProps({
  open: { type: Boolean, default: false },
  initial: { type: Object, required: true },
})

const emit = defineEmits(['close', 'submitted'])

const projects = PROJECTS
const submittedSuccess = ref(false)
const modalPanelRef = ref(null)
const contactError = ref('')
const submitError = ref('')
const saving = ref(false)
let previousBodyOverflow = ''
let preferredFormat = ''

const form = reactive({
  projectId: '', sessionId: '', format: '',
  name: '',
  contact: '',
  experience: 'Đã biết cơ bản, muốn luyện Responsive & Vue 3',
})

const sessions = computed(() => openWorkshopSessions.value.filter(s => s.projectId && s.projectId === form.projectId))
const selectedSession = computed(() => sessions.value.find(s => s.id === form.sessionId))
const isInquiry = computed(() => Boolean(form.projectId) && !form.sessionId && !sessions.value.length)
const formats = computed(() => isInquiry.value ? requestFormats : sessionFormats(selectedSession.value))
const canSubmit = computed(() => formats.value.includes(form.format) &&
  (isInquiry.value || selectedSession.value?.takenSeats < selectedSession.value?.totalSeats))

function chooseFormat(preferred = form.format || preferredFormat) {
  form.format = formats.value.includes(preferred) ? preferred : formats.value[0] || ''
}

function chooseSession(sessionId = '', preferred = '') {
  preferredFormat = preferred
  const available = sessions.value.filter(s => s.takenSeats < s.totalSeats)
  const candidates = preferred ? available.filter(s => sessionFormats(s).includes(preferred)) : available
  form.sessionId = sessionId || (candidates.length === 1 ? candidates[0].id : '')
  chooseFormat(preferred)
}

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      submittedSuccess.value = false
      contactError.value = ''
      submitError.value = ''
      form.projectId = props.initial.projectId || ''
      chooseSession(props.initial.sessionId, props.initial.format)
      nextTick(() => {
        const firstField = modalPanelRef.value?.querySelector('select, input, button')
        firstField?.focus()
      })
    } else {
      document.body.style.overflow = previousBodyOverflow
    }
  }
)

const selectedTopicLabel = computed(() => {
  if (form.projectId === 'workshop-intro') {
    return 'Buổi trải nghiệm Xưởng cuối tuần'
  }
  const found = PROJECTS.find((p) => p.id === form.projectId)
  return found ? found.title : 'Dự án thực hành WebCraft'
})

async function handleSubmit() {
  if (saving.value || !canSubmit.value) return
  submitError.value = ''
  contactError.value = ''
  if (form.name.length < 2) return

  const contact = form.contact.trim()
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
  const isPhone = /^(0|\+84)\d{9,10}$/.test(contact.replace(/[\s.-]/g, ''))
  if (!isEmail && !isPhone) {
    contactError.value = 'Nhập email hợp lệ hoặc số Zalo 10–11 chữ số.'
    nextTick(() => modalPanelRef.value?.querySelector('#booking-contact')?.focus())
    return
  }
  const message = isInquiry.value ? 'Đã gửi yêu cầu tư vấn.' : 'Đã giữ chỗ cho ' + selectedSession.value.title + '.'
  saving.value = true
  try {
    await apiRequest('bookings', { ...form, sessionRevision: selectedSession.value?.revision ?? 0, kind: isInquiry.value ? 'request' : 'workshop' })
    submittedSuccess.value = true
    emit('submitted', message)
  } catch (error) {
    submitError.value = error.message
    if (error.status === 409) await loadCatalog(true)
  } finally {
    saving.value = false
  }
}

function handleEscape(e) {
  if (e.key === 'Escape' && props.open && !saving.value) {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', handleEscape))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleEscape)
  document.body.style.overflow = previousBodyOverflow
})
</script>
