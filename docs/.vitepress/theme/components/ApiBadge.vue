<script setup lang="ts">
import { computed } from 'vue'

export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'WS'

const props = defineProps<{
  method: ApiMethod
}>()

const variantClass = computed(() => `api-badge--${props.method.toLowerCase()}`)
</script>

<template>
  <span class="api-badge" :class="variantClass">{{ props.method }}</span>
</template>
