<script setup lang="ts">
import { useState } from 'nuxt/app'

const helpModalOpen = useState<boolean>('coddle:ui:help', () => false)

const openHelp = () => {
  helpModalOpen.value = true
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <div class="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-6">
      <header class="flex items-center justify-between pb-6">
        <NuxtLink to="/" class="flex items-baseline gap-2">
          <span class="text-lg font-bold tracking-tight text-brand">Coddle</span>
          <span class="hidden text-xs font-medium uppercase tracking-widest text-slate-600 sm:inline">
            Daily Coding Challenge
          </span>
        </NuxtLink>
        <nav class="flex items-center gap-2">
          <NuxtLink
            to="/about"
            class="rounded-full border border-slate-700/60 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white sm:text-sm"
          >
            How to Play
          </NuxtLink>
          <button
            type="button"
            class="rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-200 shadow-lg shadow-slate-950/40 transition hover:border-brand hover:text-brand sm:text-sm"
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
      <footer class="pt-8 text-center text-xs text-slate-500">
        <p>Built for developers who love language quirks. New challenge every UTC day.</p>
      </footer>
    </div>
  </div>
</template>
