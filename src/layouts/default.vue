<script setup lang="ts">
import { useState } from 'nuxt/app'

const helpModalOpen = useState<boolean>('coddle:ui:help', () => false)

const openHelp = () => {
  helpModalOpen.value = true
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <div class="safe-area-wrap mx-auto flex min-h-screen w-full max-w-3xl flex-col px-5 py-5 sm:px-8 sm:py-6">
      <header class="flex items-center justify-between pb-5 sm:pb-6">
        <NuxtLink to="/" class="flex items-baseline gap-2">
          <span class="text-xl font-bold tracking-tight text-brand sm:text-2xl">Coddle</span>
          <span class="hidden text-xs font-medium uppercase tracking-widest text-slate-600 md:inline">
            Daily Coding Challenge
          </span>
        </NuxtLink>
        <nav class="flex items-center gap-2">
          <NuxtLink
            to="/about"
            class="rounded-full border border-slate-700/60 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white sm:px-4 sm:text-sm"
          >
            How to Play
          </NuxtLink>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 text-sm font-medium text-slate-200 shadow-lg shadow-slate-950/40 transition hover:border-brand hover:text-brand"
            aria-label="Open help modal"
            @click="openHelp"
          >
            ?
          </button>
        </nav>
      </header>
      <main class="flex-grow">
        <slot />
      </main>
      <footer class="pb-2 pt-10 text-center text-xs leading-relaxed text-slate-500 sm:pt-12">
        <p>Built for developers who love language quirks.<br class="sm:hidden" /> New challenge every UTC day.</p>
      </footer>
    </div>
    <GitHubStarButton />
  </div>
</template>

<style scoped>
.safe-area-wrap {
  padding-left: max(1.25rem, env(safe-area-inset-left));
  padding-right: max(1.25rem, env(safe-area-inset-right));
  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
}

@media (min-width: 640px) {
  .safe-area-wrap {
    padding-left: max(2rem, env(safe-area-inset-left));
    padding-right: max(2rem, env(safe-area-inset-right));
  }
}
</style>
