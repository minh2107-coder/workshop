<script setup>
import { nextTick, ref } from 'vue'
import { apiRequest } from '@/api'
import { PROJECTS, PROJECT_CATEGORIES, WORKSHOP_MENTORS, WORKSHOP_SESSIONS } from '@/data/projects'

const draft = ref(null)
const error = ref('')
const notice = ref('')
const busy = ref(false)
const titleInput = ref(null)
const addButton = ref(null)
let trigger
let nextKey = 0

function slide(src = '', label = '', sourceUrl = '') {
  return { key: ++nextKey, src, label, sourceUrl }
}

async function edit(project, event) {
  trigger = event.currentTarget
  error.value = notice.value = ''
  const gallery = project?.gallery.map(item => slide(item.src, item.label, item.sourceUrl)) ?? []
  if (project?.image && !gallery.some(item => item.src === project.image)) gallery.unshift(slide(project.image, 'Ảnh bìa'))
  draft.value = {
    id: project?.id, revision: project?.revision ?? 0, title: project?.title ?? '',
    shortDesc: project?.shortDesc ?? '', category: project?.category ?? PROJECT_CATEGORIES[1],
    level: project?.level ?? 'Cơ bản', mentorId: project?.mentorId ?? WORKSHOP_MENTORS[0]?.id,
    durationHours: project?.durationHours ?? 1, techStack: project?.techStack ?? '',
    tags: project?.tags.join(', ') ?? '', overview: project?.overview ?? '',
    highlights: project?.highlights.join('\n') ?? '', checklist: project?.checklist.join('\n') ?? '',
    codeSnippet: project?.codeSnippet ?? '', projectUrl: project?.projectUrl ?? '',
    repositoryUrl: project?.repositoryUrl ?? '', gallery,
    cover: gallery.find(item => item.src === project?.image)?.key ?? gallery[0]?.key,
  }
  await nextTick()
  titleInput.value?.focus()
}

async function closeEditor() {
  draft.value = null
  error.value = ''
  await nextTick()
  if (trigger?.isConnected) trigger.focus()
  else addButton.value?.focus()
}

function addSlide(item = slide()) {
  draft.value.gallery.push(item)
  draft.value.cover ??= item.key
}

function removeSlide(item) {
  const form = draft.value
  form.gallery = form.gallery.filter(row => row.key !== item.key)
  if (form.cover === item.key) form.cover = form.gallery[0]?.key
}

async function readImage(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) {
    throw new Error('Chọn ảnh JPG, PNG hoặc WebP tối đa 10 MB.')
  }
  const bitmap = await createImageBitmap(file)
  try {
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const src = canvas.toDataURL('image/webp', 0.84)
    if (src.length > 1400023) throw new Error('Ảnh vẫn quá lớn. Hãy chọn ảnh nhỏ hơn.')
    return src
  } finally {
    bitmap.close()
  }
}

async function upload(event, replace) {
  const files = Array.from(event.target.files)
  event.target.value = ''
  if (!files.length || busy.value) return
  error.value = ''
  if (!replace && draft.value.gallery.length + files.length > 12) {
    error.value = 'Mỗi dự án có tối đa 12 ảnh.'
    return
  }
  busy.value = true
  try {
    const pending = []
    for (const file of files) pending.push(slide(await readImage(file), file.name.replace(/\.[^.]+$/, '')))
    if (replace) {
      replace.src = pending[0].src
      replace.sourceUrl = ''
    } else pending.forEach(addSlide)
  } catch (cause) {
    error.value = cause.name === 'InvalidStateError' ? 'Không đọc được ảnh. Hãy chọn tệp ảnh khác.' : cause.message
  } finally {
    busy.value = false
  }
}

function preview(src) {
  return /^(https:\/\/|\/images\/|\/api\/project-images\/|data:image\/webp;base64,)/i.test(src)
}

async function save() {
  if (busy.value) return
  error.value = ''
  const f = draft.value
  const coverIndex = f.gallery.findIndex(item => item.key === f.cover)
  if (coverIndex < 0) {
    error.value = 'Thêm ít nhất một ảnh và chọn ảnh bìa.'
    return
  }
  busy.value = true
  try {
    const split = (s, delimiter) => s.split(delimiter).map(line => line.trim()).filter(Boolean)
    const { id, ...fields } = f
    const payload = { ...fields, coverIndex, tags: split(f.tags || f.techStack, /[,·]/),
      highlights: split(f.highlights, '\n'), checklist: split(f.checklist, '\n'),
      gallery: f.gallery.map(({ label, src, sourceUrl }) => ({ label, src, sourceUrl })),
    }
    const path = 'admin/projects' + (id ? '/' + encodeURIComponent(id) : '')
    const project = await apiRequest(path, payload, id ? 'PATCH' : 'POST')
    const at = PROJECTS.findIndex(row => row.id === project.id)
    if (at < 0) PROJECTS.push(project)
    else PROJECTS.splice(at, 1, project)
    notice.value = (id ? 'Đã cập nhật ' : 'Đã thêm ') + project.title + '.'
    busy.value = false
    await closeEditor()
  } catch (cause) {
    error.value = cause.message
  } finally {
    busy.value = false
  }
}

async function remove(project) {
  if (busy.value || !window.confirm('Xóa dự án “' + project.title + '” khỏi thư viện?')) return
  busy.value = true
  notice.value = error.value = ''
  try {
    await apiRequest('admin/projects/' + encodeURIComponent(project.id), { revision: project.revision ?? 0 }, 'DELETE')
    const at = PROJECTS.findIndex(row => row.id === project.id)
    if (at >= 0) PROJECTS.splice(at, 1)
    for (const session of WORKSHOP_SESSIONS) {
      if (session.projectId === project.id) session.projectId = null
    }
    notice.value = 'Đã xóa ' + project.title + '.'
    busy.value = false
    await nextTick()
    addButton.value?.focus()
  } catch (cause) {
    error.value = cause.message
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="panel col-12 manager" aria-labelledby="manage-projects">
    <header>
      <h2 id="manage-projects">Quản lý dự án</h2>
      <button v-if="!draft" ref="addButton" class="btn btn-primary" type="button" :disabled="busy" @click="edit(null, $event)">Thêm dự án</button>
    </header>
    <p v-if="notice" role="status">{{ notice }}</p>
    <p v-if="error" class="error" role="alert">{{ error }}</p>

    <form v-if="draft" @submit.prevent="save">
      <fieldset :disabled="busy" class="editor">
        <legend>{{ draft.id ? 'Sửa dự án' : 'Dự án mới' }}</legend>
        <div class="fields">
          <label>Tên dự án<input ref="titleInput" v-model.trim="draft.title" required maxlength="160" class="form-input" /></label>
          <label>Chủ đề<select v-model="draft.category" required class="form-select"><option v-for="cat in PROJECT_CATEGORIES.slice(1)" :key="cat">{{ cat }}</option></select></label>
          <label>Website dự án<input v-model.trim="draft.projectUrl" type="url" placeholder="https://" required class="form-input" /></label>
          <label>Mã nguồn (tùy chọn)<input v-model.trim="draft.repositoryUrl" type="url" placeholder="https://" class="form-input" /></label>
          <label>Công nghệ chính<input v-model.trim="draft.techStack" required maxlength="250" class="form-input" /></label>
          <label>Cấp độ<select v-model="draft.level" class="form-select"><option>Cơ bản</option><option>Trung cấp</option><option>Nâng cao</option></select></label>
        </div>
        <label>Mô tả ngắn<textarea v-model.trim="draft.shortDesc" required maxlength="800" rows="2" class="form-input"></textarea></label>

        <h3>Ảnh bìa và thư viện ảnh</h3>
        <p class="hint">Chọn một ảnh làm bìa. Có thể tải tối đa 12 ảnh JPG, PNG, WebP hoặc dùng URL ảnh HTTPS.</p>
        <div class="actions">
          <label>Tải ảnh từ máy<input type="file" accept="image/jpeg,image/png,image/webp" multiple @change="upload($event)" /></label>
          <button type="button" class="btn btn-outline" :disabled="draft.gallery.length >= 12" @click="addSlide()">Thêm ảnh bằng URL</button>
        </div>
        <div class="slides">
          <fieldset v-for="(item, i) in draft.gallery" :key="item.key" class="slide">
            <legend>Ảnh {{ i + 1 }}</legend>
            <img v-if="preview(item.src)" :src="item.src" :alt="item.label || 'Ảnh xem trước'" />
            <label class="radio"><input v-model="draft.cover" type="radio" name="cover" :value="item.key" /> Dùng làm ảnh bìa</label>
            <label>Chú thích ảnh<input v-model.trim="item.label" required maxlength="180" class="form-input" /></label>
            <label v-if="!item.src.startsWith('data:')">Địa chỉ ảnh<input v-model.trim="item.src" required class="form-input" placeholder="https://" /></label>
            <label>Thay tệp ảnh<input type="file" accept="image/jpeg,image/png,image/webp" @change="upload($event, item)" /></label>
            <label>Nguồn ảnh (tùy chọn)<input v-model.trim="item.sourceUrl" type="url" class="form-input" /></label>
            <button type="button" class="btn btn-outline" @click="removeSlide(item)">Bỏ ảnh</button>
          </fieldset>
        </div>

        <details>
          <summary>Nội dung thực hành</summary>
          <div class="fields">
            <label>Thời lượng (giờ)<input v-model.number="draft.durationHours" type="number" min="0.01" max="10000" step="any" class="form-input" required /></label>
            <label>Mentor<select v-model="draft.mentorId" required class="form-select"><option v-for="m in WORKSHOP_MENTORS" :key="m.id" :value="m.id">{{ m.name }}</option></select></label>
          </div>
          <label>Thẻ công nghệ, cách nhau bằng dấu phẩy<input v-model="draft.tags" class="form-input" /></label>
          <label>Tổng quan<textarea v-model="draft.overview" class="form-input" rows="3"></textarea></label>
          <label>Kỹ năng, mỗi dòng một mục<textarea v-model="draft.highlights" class="form-input" rows="3"></textarea></label>
          <label>Checklist, mỗi dòng một mục<textarea v-model="draft.checklist" class="form-input" rows="3"></textarea></label>
          <label>Mã gợi ý<textarea v-model="draft.codeSnippet" class="form-input mono" rows="4"></textarea></label>
        </details>
        <div class="actions">
          <button type="submit" class="btn btn-primary">{{ busy ? 'Đang xử lý…' : 'Lưu dự án' }}</button>
          <button type="button" class="btn btn-outline" @click="closeEditor">Hủy</button>
        </div>
      </fieldset>
    </form>

    <ul v-else class="project-list">
      <li v-for="project in PROJECTS" :key="project.id">
        <img :src="project.image" alt="" loading="lazy" />
        <div class="project-name"><strong>{{ project.title }}</strong><small>{{ project.category }} · {{ project.gallery.length }} ảnh</small></div>
        <div class="actions">
          <button type="button" class="btn btn-outline" :disabled="busy" :aria-label="'Sửa ' + project.title" @click="edit(project, $event)">Sửa</button>
          <button type="button" class="btn btn-ghost danger" :disabled="busy" :aria-label="'Xóa ' + project.title" @click="remove(project)">Xóa</button>
        </div>
      </li>
      <li v-if="!PROJECTS.length">Chưa có dự án.</li>
    </ul>
  </section>
</template>

<style scoped>
.manager header, .actions { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.manager header { justify-content: space-between; }
h2, h3, p { margin: 0; }
h2 { font: 700 20px/1.4 var(--font-display); }
h3 { margin-top: 6px; font-size: 17px; }
.project-list { list-style: none; margin: 16px 0 0; padding: 0; }
.project-list li { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-top: 1px solid var(--border-subtle); flex-wrap: wrap; }
.project-list img { width: 84px; aspect-ratio: 32/19; object-fit: contain; border-radius: 6px; background: var(--bg-soft); }
.project-name { flex: 1; min-width: 110px; }
.project-name small, .hint { display: block; color: var(--text-secondary); font-size: 13px; }
.editor, .slide, details[open] { display: grid; gap: 14px; }
.editor { border: 0; padding: 0; margin: 18px 0 0; min-width: 0; }
legend, summary { font-weight: 650; }
.editor > legend { margin-bottom: 10px; }
.fields, .slides { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; }
label { display: grid; gap: 5px; font-size: 14px; }
input, select, textarea { width: 100%; min-width: 0; }
.radio { display: flex; align-items: center; }
.radio input { width: auto; }
.slide { min-width: 0; margin: 0; border: 1px solid var(--border-strong); padding: 12px; border-radius: var(--radius-md); }
.slide img { width: 100%; height: 130px; object-fit: contain; background: var(--bg-soft); }
summary { cursor: pointer; padding-block: 8px; }
.btn { min-height: 44px; }
.error, .danger { color: var(--text-main); }
.error { border-left: 3px solid #d97706; padding-left: 10px; }
[role="alert"], [role="status"] { margin-block: 12px; }
@media (max-width: 680px) { .fields, .slides { grid-template-columns: 1fr; } .project-list img { width: 60px; } }
</style>
