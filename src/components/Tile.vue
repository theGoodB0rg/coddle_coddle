<script setup lang="ts">
import { computed } from 'vue'

type TileState = 'empty' | 'active' | 'correct' | 'present' | 'absent'
type TileAnimation = 'none' | 'reveal' | 'invalid' | 'celebrate'

const stateToClass: Record<TileState, string> = {
  empty: 'bg-slate-900 border-slate-800 text-slate-100/50',
  active: 'bg-slate-800 border-brand/40 text-slate-50 shadow-[0_0_0_1px_rgba(56,189,248,0.35)]',
  correct: 'bg-tile-correct border-tile-correct text-slate-950',
  present: 'bg-tile-present border-tile-present text-slate-950',
  absent: 'bg-tile-absent border-tile-absent text-slate-200/80'
}

const animationToClass: Record<TileAnimation, string> = {
  none: '',
  reveal: 'data-[animation=reveal]:animate-[reveal_600ms_ease-in-out_forwards]',
  invalid: 'data-[animation=invalid]:animate-[shake_300ms_ease-in-out]',
  celebrate: 'data-[animation=celebrate]:animate-[bounce_500ms_ease-in-out]'
}

const props = withDefaults(
  defineProps<{
    letter?: string
    state?: TileState
    animation?: TileAnimation
  }>(),
  {
    letter: '',
    state: 'empty',
    animation: 'none'
  }
)

const tileClasses = computed(() => stateToClass[props.state])
const animationClasses = computed(() => animationToClass[props.animation])
const ariaLabel = computed(() => {
  if (!props.letter) {
    return 'Empty tile'
  }

  const statusDescriptions: Record<TileState, string> = {
    empty: 'Empty tile',
    active: 'In-progress letter',
    correct: 'Correct letter in correct position',
    present: 'Letter present in different position',
    absent: 'Letter not in solution'
  }

  const description = statusDescriptions[props.state]
  return `${props.letter} — ${description}`
})
</script>

<template>
  <div
    role="gridcell"
    class="flex aspect-square select-none items-center justify-center rounded-md border text-2xl font-bold uppercase transition-all duration-200"
    :class="[tileClasses, animationClasses]"
    :data-state="props.state"
    :data-animation="props.animation"
    :aria-label="ariaLabel"
  >
    {{ props.letter ?? '' }}
  </div>
</template>

<style scoped>
@keyframes reveal {
  0% {
    transform: rotateX(0deg);
  }
  50% {
    transform: rotateX(-90deg);
  }
  100% {
    transform: rotateX(0deg);
  }
}

@keyframes shake {
  0%,
  100% {
    transform: translateX(0);
  }
  25% {
    transform: translateX(-6px);
  }
  75% {
    transform: translateX(6px);
  }
}

@keyframes bounce {
  0% {
    transform: translateY(0);
  }
  30% {
    transform: translateY(-12px);
  }
  60% {
    transform: translateY(0);
  }
  80% {
    transform: translateY(-4px);
  }
  100% {
    transform: translateY(0);
  }
}
</style>
