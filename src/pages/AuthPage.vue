<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { authRequest } from '@/auth'

const props = defineProps({ signup: Boolean })
const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')
const pending = ref(false)
const title = computed(() => props.signup ? 'Tạo tài khoản' : 'Đăng nhập')

async function submit() {
  if (pending.value) return
  pending.value = true
  error.value = ''
  try {
    await authRequest(props.signup ? 'signup' : 'login', {
      email: email.value.trim(), password: password.value,
    })
    password.value = ''
    await router.replace('/')
  } catch (cause) {
    error.value = cause instanceof TypeError || cause instanceof SyntaxError
      ? 'Chưa kết nối được máy chủ. Vui lòng thử lại.' : cause.message
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <main class="auth-page">
    <RouterLink class="brand-name auth-home" to="/" aria-label="WebCraft – Trang chủ">
      <img class="brand-mark" src="/images/fpt-polytechnic.webp" width="640" height="465" alt="FPT Polytechnic" />
      WebCraft <span class="brand-tag">LAB</span></RouterLink>
    <div class="auth-layout">
      <div class="auth-art" aria-hidden="true"><img src="/images/hero-weblab.svg" alt="" /></div>
      <section class="auth-panel" aria-labelledby="auth-title">
        <h1 id="auth-title" class="section-title">{{ title }}</h1>
        <form @submit.prevent="submit">
          <div class="form-field">
            <label for="auth-email" class="form-label">Email</label>
            <input id="auth-email" v-model="email" class="form-input" type="email" autocomplete="username" maxlength="254" required />
          </div>
          <div class="form-field">
            <label for="auth-password" class="form-label">Mật khẩu</label>
            <input id="auth-password" v-model="password" class="form-input" type="password"
              :autocomplete="signup ? 'new-password' : 'current-password'" :minlength="signup ? 12 : 1"
              :aria-describedby="signup ? 'password-hint' : undefined" maxlength="128" required />
            <small v-if="signup" id="password-hint">Dùng ít nhất 12 ký tự.</small>
          </div>
          <p v-if="error" class="auth-error" role="alert">{{ error }}</p>
          <button class="btn btn-primary" type="submit" :disabled="pending">
            {{ pending ? 'Đang xử lý…' : title }}
          </button>
        </form>
        <p class="auth-switch">
          {{ signup ? 'Đã có tài khoản?' : 'Chưa có tài khoản?' }}
          <RouterLink :to="signup ? '/login' : '/signup'">{{ signup ? 'Đăng nhập' : 'Đăng ký' }}</RouterLink>
        </p>
      </section>
    </div>
  </main>
</template>

<style scoped>
.auth-page { max-width: 940px; margin: 0 auto; padding: clamp(24px, 7vh, 80px) 20px; }
.auth-home { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 24px; }
.auth-layout { display: grid; grid-template-columns: 1fr 1fr; overflow: hidden; border: 1px solid var(--border-strong); border-radius: var(--radius-lg); background: var(--bg-surface); box-shadow: var(--shadow-soft); }
.auth-art { display: grid; align-items: center; background: var(--bg-tint-primary); }
.auth-art img { width: 100%; }
.auth-panel { padding: clamp(24px, 4vw, 48px); }
form { margin-top: 28px; }
.form-input, form button { min-height: 44px; }
form button { width: 100%; margin-top: 6px; }
small, .auth-switch { color: var(--text-secondary); }
.auth-switch { margin: 24px 0 0; }
.auth-switch a { font-weight: 600; color: var(--text-main); text-decoration: underline; }
.auth-error { color: var(--text-main); border-left: 3px solid var(--brand-amber); padding-left: 10px; }
@media (max-width: 680px) {
  .auth-page { max-width: 480px; }
  .auth-layout { grid-template-columns: 1fr; }
  .auth-art { display: none; }
}
</style>
