<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  options: string[]
  attempts: number[]
  correctIndex: number | null
  disabled: boolean
}>()

const emit = defineEmits<{
  select: [index: number]
}>()

function getOptionState(index: number): 'idle' | 'correct' | 'wrong' | 'disabled' {
  if (!props.attempts.includes(index)) {
    if (props.disabled) return 'disabled'
    return 'idle'
  }

  if (index === props.correctIndex) return 'correct'
  return 'wrong'
}

function getOptionClass(index: number): string {
  const state = getOptionState(index)
  const base = 'option-card'

  const stateClasses: Record<string, string> = {
    idle: 'option-idle',
    correct: 'option-correct',
    wrong: 'option-wrong',
    disabled: 'option-disabled'
  }

  return `${base} ${stateClasses[state]}`
}

function handleSelect(index: number) {
  if (props.disabled || props.attempts.includes(index)) return
  emit('select', index)
}

function handleKeydown(event: KeyboardEvent, index: number) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleSelect(index)
  }
}

const optionLabels = ['A', 'B', 'C', 'D']

const showCorrectHighlight = computed(() => props.disabled && props.correctIndex !== null)
</script>

<template>
  <div class="option-grid" role="group" aria-label="Answer options">
    <button
      v-for="(option, index) in options"
      :key="index"
      :class="[
        getOptionClass(index),
        {
          'option-reveal-correct':
            showCorrectHighlight &&
            index === correctIndex &&
            !attempts.includes(index)
        }
      ]"
      :disabled="disabled || attempts.includes(index)"
      :aria-label="`Option ${optionLabels[index]}: ${option}`"
      :aria-pressed="attempts.includes(index)"
      type="button"
      @click="handleSelect(index)"
      @keydown="handleKeydown($event, index)"
    >
      <span class="option-label">{{ optionLabels[index] }}</span>
      <span class="option-text">
        <code>{{ option }}</code>
      </span>
    </button>
  </div>
</template>

<style scoped>
.option-grid {
  @apply grid w-full grid-cols-1 gap-3 sm:grid-cols-2;
}

.option-card {
  @apply relative flex items-center gap-3 rounded-xl border px-4 py-4 text-left text-sm font-medium transition-all duration-200 sm:px-5 sm:py-4 sm:text-base;
  cursor: pointer;
  outline: none;
}

.option-card:focus-visible {
  @apply ring-2 ring-brand ring-offset-2 ring-offset-slate-950;
}

.option-label {
  @apply flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold uppercase sm:h-8 sm:w-8;
  background: rgba(255, 255, 255, 0.06);
}

.option-text {
  @apply flex-1;
}

.option-text code {
  font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
  @apply text-[13px] sm:text-sm;
}

/* States */
.option-idle {
  @apply border-slate-700/60 bg-slate-900/60 text-slate-200;
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.03);
}

.option-idle:hover:not(:disabled) {
  @apply border-brand/40 text-white;
  background: rgba(15, 23, 42, 0.9);
  box-shadow:
    0 0 0 1px rgba(56, 189, 248, 0.15),
    0 4px 16px rgba(0, 0, 0, 0.3);
  transform: translateY(-1px);
}

.option-idle:active:not(:disabled) {
  transform: translateY(0);
}

.option-correct {
  @apply border-emerald-500/60 text-emerald-200;
  background: rgba(16, 185, 129, 0.15);
  box-shadow:
    0 0 0 1px rgba(16, 185, 129, 0.2),
    0 4px 20px rgba(16, 185, 129, 0.12);
  animation: reveal-correct 0.4s ease-out;
}

.option-correct .option-label {
  @apply bg-emerald-500/20 text-emerald-300;
}

.option-wrong {
  @apply border-red-500/40 text-red-300/70;
  background: rgba(239, 68, 68, 0.08);
  box-shadow: 0 0 0 1px rgba(239, 68, 68, 0.12);
  animation: reveal-wrong 0.4s ease-out;
}

.option-wrong .option-label {
  @apply bg-red-500/15 text-red-400/70;
}

.option-disabled {
  @apply cursor-default border-slate-800/40 text-slate-500;
  background: rgba(15, 23, 42, 0.4);
}

.option-reveal-correct {
  @apply border-emerald-500/60 text-emerald-200;
  background: rgba(16, 185, 129, 0.15);
  box-shadow:
    0 0 0 1px rgba(16, 185, 129, 0.2),
    0 4px 20px rgba(16, 185, 129, 0.12);
  animation: reveal-correct 0.6s ease-out;
}

.option-reveal-correct .option-label {
  @apply bg-emerald-500/20 text-emerald-300;
}

@keyframes reveal-correct {
  0% {
    transform: scale(1);
  }
  30% {
    transform: scale(1.03);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes reveal-wrong {
  0%, 100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-4px);
  }
  40% {
    transform: translateX(4px);
  }
  60% {
    transform: translateX(-2px);
  }
  80% {
    transform: translateX(2px);
  }
}
</style>
