<script setup lang="ts">
defineProps<{
  maxAttempts: number
  usedAttempts: number
  results: Array<'correct' | 'wrong'>
}>()
</script>

<template>
  <div class="attempt-tracker" role="status" :aria-label="`${maxAttempts - usedAttempts} attempts remaining`">
    <div
      v-for="i in maxAttempts"
      :key="i"
      class="attempt-pip"
      :class="{
        'pip-correct': results[i - 1] === 'correct',
        'pip-wrong': results[i - 1] === 'wrong',
        'pip-unused': i > usedAttempts
      }"
    >
      <span v-if="results[i - 1] === 'correct'" class="pip-icon">✓</span>
      <span v-else-if="results[i - 1] === 'wrong'" class="pip-icon">✗</span>
    </div>
    <span class="attempt-label">
      {{ maxAttempts - usedAttempts }} {{ maxAttempts - usedAttempts === 1 ? 'try' : 'tries' }} left
    </span>
  </div>
</template>

<style scoped>
.attempt-tracker {
  @apply flex items-center gap-2;
}

.attempt-pip {
  @apply flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all duration-300;
}

.pip-unused {
  @apply border-2 border-slate-700/60;
  background: rgba(30, 41, 59, 0.4);
}

.pip-correct {
  @apply border-2 border-emerald-500/60 text-emerald-300;
  background: rgba(16, 185, 129, 0.2);
  animation: pip-pop 0.35s ease-out;
}

.pip-wrong {
  @apply border-2 border-red-500/40 text-red-400;
  background: rgba(239, 68, 68, 0.12);
  animation: pip-pop 0.35s ease-out;
}

.pip-icon {
  @apply leading-none;
}

.attempt-label {
  @apply ml-2 text-xs font-medium uppercase tracking-wide text-slate-500;
}

@keyframes pip-pop {
  0% {
    transform: scale(0.6);
    opacity: 0.4;
  }
  60% {
    transform: scale(1.15);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
