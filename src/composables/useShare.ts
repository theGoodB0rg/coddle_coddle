import { computed, ref } from 'vue'
import type { ComputedRef } from 'vue'
import type { GameStatus, LetterScore } from '@/composables/useGame'
import type { WordEntry } from '@/utils/wordlist'
import { getGameDayIndex, parseUTCDateKey } from '@/utils/date'

export type ShareStatus = 'idle' | 'copied' | 'shared' | 'error'

type SharePayload = {
  text: string
}

type NavigatorWithShare = Navigator & {
  share?: (data: SharePayload) => Promise<void>
  canShare?: (data: SharePayload) => boolean
}

interface UseShareOptions {
  dayKey: ComputedRef<string>
  status: ComputedRef<GameStatus>
  evaluations: ComputedRef<LetterScore[][]>
  guesses: ComputedRef<string[]>
  maxGuesses: ComputedRef<number>
  solution: ComputedRef<WordEntry>
}

const evaluationToEmoji: Record<LetterScore, string> = {
  correct: '🟩',
  present: '🟨',
  absent: '⬛'
}

export function useShare(options: UseShareOptions) {
  const shareStatus = ref<ShareStatus>('idle')
  const pending = ref(false)

  const isReady = computed(() => options.guesses.value.length > 0)

  const dayNumber = computed(() => {
    const parsedDate = parseUTCDateKey(options.dayKey.value)
    return getGameDayIndex(parsedDate) + 1
  })

  const guessCountLabel = computed(() => {
    const guessesUsed = options.guesses.value.length
    if (options.status.value === 'won') {
      return `${guessesUsed}`
    }
    if (options.status.value === 'lost') {
      return 'X'
    }
    return `${guessesUsed || 0}`
  })

  const emojiGrid = computed(() => {
    if (!options.evaluations.value.length) {
      return ''
    }

    return options.evaluations.value
      .map((evaluation) =>
        evaluation
          .map((letterScore) => evaluationToEmoji[letterScore] ?? evaluationToEmoji.absent)
          .join('')
      )
      .join('\n')
  })

  const shareText = computed(() => {
    if (!isReady.value) {
      return ''
    }

    const sections: string[] = []

    sections.push(
      `Coddle #${dayNumber.value.toString().padStart(3, '0')} ${guessCountLabel.value}/${options.maxGuesses.value} 💻`
    )

    if (emojiGrid.value) {
      sections.push('', emojiGrid.value)
    }

    if (options.status.value === 'lost') {
      sections.push('', `Solution: ${options.solution.value.word}`)
    }

    sections.push('', 'https://coddle.dev')

    return sections.join('\n')
  })

  const disabledReason = computed(() => {
    if (options.status.value === 'playing') {
      return 'Finish the puzzle to unlock sharing.'
    }
    if (!isReady.value) {
      return 'Make at least one guess to share your progress.'
    }
    return null
  })

  async function share(): Promise<boolean> {
    if (pending.value || !shareText.value) {
      return false
    }

    if (import.meta.server) {
      return false
    }

    pending.value = true
    shareStatus.value = 'idle'

    const text = shareText.value

    const attemptClipboard = async () => {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
        shareStatus.value = 'copied'
        return true
      }
      return false
    }

    try {
      if (
        typeof navigator !== 'undefined' &&
        'share' in navigator &&
        (navigator as NavigatorWithShare).canShare?.({ text }) !== false
      ) {
        await (navigator as NavigatorWithShare).share?.({ text })
        shareStatus.value = 'shared'
        return true
      }

      if (await attemptClipboard()) {
        return true
      }

      throw new Error('Share APIs unavailable')
    } catch (error) {
      if (await attemptClipboard()) {
        return true
      }

      console.warn('[coddle] Share failed', error)
      shareStatus.value = 'error'
      return false
    } finally {
      pending.value = false
    }
  }

  function resetStatus() {
    shareStatus.value = 'idle'
  }

  return {
    share,
    shareText,
    shareStatus,
    pending,
    disabledReason,
    isReady,
    dayNumber,
    resetStatus
  }
}
