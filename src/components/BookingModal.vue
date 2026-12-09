<template>
  <div v-if="open" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title" @click.self="$emit('close')">
    <div ref="modalPanelRef" class="modal-panel">
      <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 18px">
        <div>
          <span class="badge badge-primary" style="margin-bottom: 8px">WebCraft Studio · Đăng ký thực hành</span>
          <h2 id="booking-modal-title" style="margin: 0; font-family: var(--font-display); font-size: 22px; font-weight: 800">
            {{ submittedSuccess ? 'Giữ chỗ thành công!' : 'Đăng ký thực hành Website' }}
          </h2>
        </div>
        <button type="button" class="btn-icon" aria-label="Đóng hộp thoại" @click="$emit('close')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <template v-if="!submittedSuccess">
        <form @submit.prevent="handleSubmit">
          <div class="form-field">
            <label for="booking-project" class="form-label">Đề tài thực hành / Buổi Workshop</label>
            <select id="booking-project" v-model="form.projectId" class="form-select">
              <option value="workshop-intro">Buổi trải nghiệm Xưởng cuối tuần (Tư vấn lộ trình)</option>
              <option v-for="p in projects" :key="p.id" :value="p.id">
                {{ p.title }} ({{ p.level }} · {{ p.duration }})
              </option>
            </select>
          </div>

          <div class="form-field">
            <label for="booking-format" class="form-label">Hình thức tham gia</label>
            <select id="booking-format" v-model="form.format" class="form-select">
              <option value="Offline tại Studio Q.1 (Thứ 7 / Chủ Nhật)">Offline tại Studio Q.1 (Thứ 7 / Chủ Nhật)</option>
              <option value="Online Live Coding qua Google Meet">Online Live Coding qua Google Meet</option>
              <option value="Nhận Blueprint & Starter + Review 1:1">Nhận Blueprint &amp; Starter + Review 1:1</option>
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

          <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px">
            <button type="button" class="btn btn-outline" @click="$emit('close')">Hủy</button>
            <button type="submit" class="btn btn-primary">Xác nhận đăng ký</button>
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
            <div><strong>Hình thức:</strong> {{ form.format }}</div>
            <div><strong>Liên hệ:</strong> {{ form.contact }}</div>
          </div>
        </div>
        <p style="margin: 0 0 18px; font-size: 13.5px; color: var(--text-secondary)">
          Mentor phụ trách sẽ gửi tài liệu Starter Kit &amp; hướng dẫn chuẩn bị môi trường trước buổi thực hành.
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
import { PROJECTS } from '@/data/projects'

const props = defineProps({
  open: { type: Boolean, default: false },
  initialProjectId: { type: String, default: '' },
})

const emit = defineEmits(['close', 'submitted'])

const projects = PROJECTS
const submittedSuccess = ref(false)
const modalPanelRef = ref(null)
const contactError = ref('')
let previousBodyOverflow = ''

const form = reactive({
  projectId: props.initialProjectId || 'workshop-intro',
  format: 'Offline tại Studio Q.1 (Thứ 7 / Chủ Nhật)',
  name: '',
  contact: '',
  experience: 'Đã biết cơ bản, muốn luyện Responsive & Vue 3',
})

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      previousBodyOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      submittedSuccess.value = false
      contactError.value = ''
      form.projectId = props.initialProjectId || 'workshop-intro'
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

function handleSubmit() {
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
  submittedSuccess.value = true
  emit('submitted', selectedTopicLabel.value)
}

function handleEscape(e) {
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', handleEscape))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleEscape)
  document.body.style.overflow = previousBodyOverflow
})
</script>
