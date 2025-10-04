<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'
import type { LetterScore } from '@/composables/useGame'

const rows = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK']
]

const props = withDefaults(
  defineProps<{
    hints?: Record<string, LetterScore>
    disabled?: boolean
  }>(),
  {
    hints: undefined,
    disabled: false
  }
)

const emit = defineEmits<{
  (e: 'press', key: string): void
}>()

const keyClass = (key: string) => {
  const base =
    'flex-1 select-none rounded-md px-3 py-3 text-sm font-semibold tracking-wide transition shadow-sm shadow-black/40'

  if (key === 'ENTER' || key === 'BACK') {
    return `${base} basis-[72px] bg-slate-700 text-slate-100 hover:bg-slate-600`
  }

  const hint = props.hints?.[key]

  if (!hint) {
    return `${base} bg-slate-800 text-slate-100 hover:bg-slate-700`
  }

  const hintToClass: Record<LetterScore, string> = {
    correct: `${base} bg-tile-correct text-slate-950 hover:bg-emerald-500`,
    present: `${base} bg-tile-present text-slate-950 hover:bg-amber-400`,
    absent: `${base} bg-tile-absent text-slate-200 hover:bg-slate-500`
  }

  return hintToClass[hint]
}

const isDisabled = computed(() => props.disabled)

const emitKey = (key: string) => {
  if (isDisabled.value) {
    return
  }
  emit('press', key)
}

const handleClick = (key: string) => emitKey(key)

const handleKeydown = (event: KeyboardEvent) => {
  if (isDisabled.value) {
    return
  }

  if (event.metaKey || event.ctrlKey || event.altKey) {
    return
  }

  if (event.key === 'Enter') {
    emitKey('ENTER')
    event.preventDefault()
    return
  }

  if (event.key === 'Backspace') {
    emitKey('BACK')
    event.preventDefault()
    return
  }

  const upper = event.key.toUpperCase()
  if (/^[A-Z]$/.test(upper)) {
    emitKey(upper)
    event.preventDefault()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="flex w-full flex-col gap-2" aria-label="Virtual keyboard">
    <div v-for="(row, index) in rows" :key="index" class="flex justify-center gap-2">
      <button
        v-for="key in row"
        :key="key"
        type="button"
        :class="keyClass(key)"
        :disabled="isDisabled"
        @click="handleClick(key)"
      >
        <span v-if="key === 'ENTER'">Enter</span>
        <span v-else-if="key === 'BACK'">⌫</span>
        <span v-else>{{ key }}</span>
      </button>
    </div>
  </div>
</template>
