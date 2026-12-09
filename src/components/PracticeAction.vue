<script setup>
import { currentUser } from '@/auth'

defineEmits(['book'])
</script>

<template>
  <RouterLink v-if="currentUser?.role === 'admin'" to="/admin">Quản trị</RouterLink>
  <button v-else-if="currentUser?.role === 'client'" type="button" @click="$emit('book')"><slot>Đăng ký thực hành</slot></button>
</template>
