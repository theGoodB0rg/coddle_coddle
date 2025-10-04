<script setup lang="ts">
/* eslint-disable no-console */

import { computed } from 'vue'
import type { ShareStatus } from '@/composables/useShare'

const props = withDefaults(
  defineProps<{
    status?: ShareStatus
    pending?: boolean
    disabled?: boolean
    message?: string
  }>(),
  {
    status: 'idle',
    pending: false,
    disabled: false,
    message: undefined
  }
)

const emit = defineEmits<{
  (e: 'share'): void
}>()

const isDisabled = computed(() => props.disabled || props.pending)

const label = computed(() => {
  if (props.pending) {
    return 'Copying…'
  }

  switch (props.status) {
    case 'copied':
      return 'Copied!'
    case 'shared':
      return 'Shared!'
    case 'error':
      return 'Retry share'
    default:
      return 'Share'
  }
})

const description = computed(() => {
  if (props.message) {
    return props.message
  }
  if (props.status === 'error') {
    return 'Clipboard unavailable. Try again.'
  }
  if (props.status === 'copied' || props.status === 'shared') {
    return 'Ready to paste your results.'
  }
  return 'Copies today’s result to your clipboard.'
})

const buttonClass = computed(() => {
  const base =
    'flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wide transition shadow-md shadow-brand/40 disabled:cursor-not-allowed disabled:opacity-60'

  if (props.pending) {
    return `${base} bg-brand/70 text-slate-950`
  }

  switch (props.status) {
    case 'copied':
    case 'shared':
      return `${base} bg-tile-correct text-slate-950 hover:bg-emerald-500`
    case 'error':
      return `${base} bg-red-500 text-white hover:bg-red-400`
    default:
      return `${base} bg-brand text-slate-950 hover:bg-brand-dark`
  }
})

const handleClick = () => {
  if (isDisabled.value) {
    return
  }

  emit('share')
}
</script>

<template>
  <button type="button" :class="buttonClass" :disabled="isDisabled" @click="handleClick">
    <span>{{ label }}</span>
    <span aria-hidden="true">📤</span>
  </button>
  <p class="mt-1 text-center text-[11px] uppercase tracking-wide text-slate-500" aria-live="polite">
    {{ description }}
  </p>
</template>
