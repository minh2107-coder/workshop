<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authRequest, currentUser } from '@/auth'

const router = useRouter()
const pending = ref(false)

async function logout() {
  if (pending.value) return
  pending.value = true
  try {
    await authRequest('logout', {})
    await router.replace('/')
  } catch {
    window.alert('Chưa thể đăng xuất. Vui lòng thử lại.')
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <button v-if="currentUser" type="button" :disabled="pending" @click="logout">Đăng xuất</button>
  <RouterLink v-else to="/login">Đăng nhập</RouterLink>
</template>
