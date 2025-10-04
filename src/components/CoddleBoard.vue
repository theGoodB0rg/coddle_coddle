<script setup lang="ts">
import { computed } from 'vue'
import Tile from '@/components/Tile.vue'
import type { GameStatus, LetterScore, SubmissionError } from '@/composables/useGame'

type TileState = 'empty' | 'active' | 'correct' | 'present' | 'absent'
type TileAnimation = 'none' | 'reveal' | 'invalid' | 'celebrate'

interface BoardTile {
  id: string
  letter: string
  state: TileState
  animation: TileAnimation
}

const props = withDefaults(
  defineProps<{
    guesses: string[]
    evaluations: LetterScore[][]
    currentGuess: string
    rows?: number
    columns?: number
    submissionError?: SubmissionError | null
    status?: GameStatus
    lastSubmittedGuess?: string | null
  }>(),
  {
    rows: 6,
    columns: 5,
    submissionError: null,
    status: 'playing',
    lastSubmittedGuess: null
  }
)

const rowCount = computed(() => props.rows)
const columnCount = computed(() => props.columns)

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${columnCount.value}, minmax(0, 1fr))`
}))

const tiles = computed<BoardTile[]>(() => {
  const result: BoardTile[] = []

  for (let rowIndex = 0; rowIndex < rowCount.value; rowIndex += 1) {
    const submittedGuess = props.guesses[rowIndex] ?? ''
    const evaluation = props.evaluations[rowIndex]
    const isSubmitted = Boolean(evaluation)
    const isCurrentRow = !isSubmitted && rowIndex === props.guesses.length
    const rowState: 'complete' | 'current' | 'pending' = isSubmitted
      ? 'complete'
      : isCurrentRow
        ? 'current'
        : 'pending'

    let rowAnimation: TileAnimation = 'none'

    if (rowState === 'complete' && props.lastSubmittedGuess === submittedGuess) {
      rowAnimation = props.status === 'won' ? 'celebrate' : 'reveal'
    }

    if (rowState === 'current' && props.submissionError) {
      rowAnimation = 'invalid'
    }

    const lettersForRow = (() => {
      if (rowState === 'complete') {
        return submittedGuess
      }
      if (rowState === 'current') {
        return props.currentGuess ?? ''
      }
      return ''
    })()

    for (let columnIndex = 0; columnIndex < columnCount.value; columnIndex += 1) {
      const letter = lettersForRow[columnIndex] ?? ''
      const state: TileState = (() => {
        if (rowState === 'complete') {
          const score = evaluation?.[columnIndex]
          if (!score) {
            return 'absent'
          }
          return score
        }

        if (letter) {
          return 'active'
        }

        return 'empty'
      })()

      result.push({
        id: `${rowIndex}-${columnIndex}-${rowState}-${letter || 'blank'}`,
        letter,
        state,
        animation: rowAnimation
      })
    }
  }

  return result
})
</script>

<template>
  <div
    role="grid"
    class="mx-auto grid w-full max-w-sm gap-2 sm:max-w-md"
    :aria-rowcount="rowCount"
    :aria-colcount="columnCount"
    :style="gridStyle"
  >
    <Tile
      v-for="tile in tiles"
      :key="tile.id"
      :letter="tile.letter"
      :state="tile.state"
      :animation="tile.animation"
    />
  </div>
</template>
