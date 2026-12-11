<script setup>
import { currentUser } from '@/auth'

defineEmits(['book'])
</script>

<template>
  <button v-if="currentUser?.role === 'client'" type="button" @click="$emit('book')"><slot>Đăng ký thực hành</slot></button>
</template>
