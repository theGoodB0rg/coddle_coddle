<script setup lang="ts">
defineProps<{
  explanation: string
  correctAnswer: string
  title: string
  isCorrect: boolean
}>()
</script>

<template>
  <Transition name="explanation-reveal">
    <div class="explanation-wrap">
      <div class="explanation-header">
        <span v-if="isCorrect" class="explanation-badge badge-correct">
          ✅ Correct!
        </span>
        <span v-else class="explanation-badge badge-wrong">
          The answer was <code class="explanation-answer">{{ correctAnswer }}</code>
        </span>
      </div>

      <p class="explanation-title">
        <span class="explanation-til">TIL</span>
        {{ title }}
      </p>

      <p class="explanation-body">
        {{ explanation }}
      </p>
    </div>
  </Transition>
</template>

<style scoped>
.explanation-wrap {
  @apply w-full space-y-3 rounded-xl border px-4 py-4 sm:space-y-4 sm:px-5 sm:py-5;
  border-color: rgba(56, 189, 248, 0.12);
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.7) 100%);
  backdrop-filter: blur(8px);
  box-shadow:
    0 0 0 1px rgba(56, 189, 248, 0.04),
    0 8px 24px rgba(0, 0, 0, 0.3);
}

.explanation-header {
  @apply flex items-center;
}

.explanation-badge {
  @apply inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold;
}

.badge-correct {
  @apply text-emerald-300;
  background: rgba(16, 185, 129, 0.12);
}

.badge-wrong {
  @apply text-red-300;
  background: rgba(239, 68, 68, 0.1);
}

.explanation-answer {
  font-family: 'JetBrains Mono', 'Fira Code', 'Consolas', monospace;
  @apply mx-1 rounded bg-slate-800/60 px-1.5 py-0.5 text-emerald-300;
}

.explanation-title {
  @apply text-base font-semibold text-slate-200 sm:text-lg;
}

.explanation-til {
  @apply mr-2 inline-block rounded bg-brand/15 px-2 py-0.5 text-xs font-bold uppercase tracking-widest text-brand;
}

.explanation-body {
  @apply text-sm leading-relaxed text-slate-400 sm:text-base;
}

/* Transition */
.explanation-reveal-enter-active {
  transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.explanation-reveal-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.explanation-reveal-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>
