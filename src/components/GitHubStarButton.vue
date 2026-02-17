<script setup lang="ts">
// No script logic needed, just a static link
</script>

<template>
  <a
    href="https://github.com/theGoodB0rg/coddle_coddle"
    target="_blank"
    rel="noopener noreferrer"
    class="github-star-button group"
    aria-label="Star on GitHub"
  >
    <div class="github-icon-wrapper">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        class="h-5 w-5 fill-slate-100 transition group-hover:fill-white"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.1-1.48-1.1-1.48-.9-.6.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0012 2z"
        />
      </svg>
    </div>
    <span class="text-sm font-semibold text-slate-200 transition group-hover:text-white">
      Star on GitHub
    </span>
  </a>
</template>

<style scoped>
.github-star-button {
  @apply fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-slate-700/60 bg-slate-900/80 px-4 py-2.5 shadow-lg shadow-black/40 backdrop-blur-md transition-all hover:border-slate-500 hover:bg-slate-800 hover:scale-105 active:scale-95;
  animation: pulse-attention 6s infinite;
}

@keyframes pulse-attention {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.4);
  }
  50% {
    transform: scale(1.05); /* Subtle scale up */
    box-shadow: 0 0 15px 2px rgba(99, 102, 241, 0.3); /* Brand/Indigo glow */
    border-color: rgba(99, 102, 241, 0.5);
  }
}
</style>
