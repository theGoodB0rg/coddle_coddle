<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean
  title?: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const close = () => emit('update:modelValue', false)
</script>

<template>
  <teleport to="body">
    <transition name="fade">
      <div
        v-if="props.modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        @keydown.esc.prevent="close"
        @click.self="close"
      >
        <div
          class="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl"
          role="document"
          tabindex="-1"
        >
          <header class="mb-4 flex items-center justify-between">
            <h2 class="text-lg font-semibold text-slate-100">
              {{ props.title ?? 'Modal Title' }}
            </h2>
            <button
              type="button"
              class="rounded-full p-1 text-slate-400 transition hover:text-slate-200"
              aria-label="Close modal"
              @click="close"
            >
              ✕
            </button>
          </header>
          <div class="text-sm text-slate-200">
            <slot>
              <p>This is placeholder content for the reusable modal component.</p>
            </slot>
          </div>
          <footer v-if="$slots.footer" class="mt-6 flex flex-wrap justify-end gap-3">
            <slot name="footer" />
          </footer>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
