<script setup lang="ts">
import { useState } from '#imports'

const helpModalOpen = useState<boolean>('coddle:ui:help', () => false)

const openHelp = () => {
  helpModalOpen.value = true
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <div class="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-4 py-6">
      <header class="flex items-center justify-between pb-6">
        <NuxtLink to="/" class="text-lg font-semibold tracking-tight text-brand"> Coddle </NuxtLink>
        <button
          type="button"
          class="rounded-full border border-slate-700 bg-slate-900/60 px-4 py-1 text-sm font-medium text-slate-200 shadow-lg shadow-slate-950/40 transition hover:border-brand hover:text-brand"
          aria-label="Open help modal"
          @click="openHelp"
        >
          Help
        </button>
      </header>
      <main class="flex-grow">
        <slot />
      </main>
      <footer class="pt-8 text-center text-xs text-slate-500">
        <p>Built for developers. New coding word every UTC day.</p>
      </footer>
    </div>
  </div>
</template>
