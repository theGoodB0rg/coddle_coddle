import { computed, ref } from 'vue'
import type { ComputedRef } from 'vue'
import type { ChallengeStatus } from '@/composables/useChallenge'
import type { Challenge } from '@/utils/challengeBank'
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
  status: ComputedRef<ChallengeStatus>
  attempts: ComputedRef<number[]>
  maxAttempts: ComputedRef<number>
  challenge: ComputedRef<Challenge>
  isCorrect: ComputedRef<boolean>
}

export function useShare(options: UseShareOptions) {
  const shareStatus = ref<ShareStatus>('idle')
  const pending = ref(false)

  const isReady = computed(() => options.status.value !== 'playing')

  const dayNumber = computed(() => {
    const parsedDate = parseUTCDateKey(options.dayKey.value)
    return getGameDayIndex(parsedDate) + 1
  })

  const resultEmoji = computed(() => {
    if (options.status.value === 'won') return '✅'
    if (options.status.value === 'lost') return '❌'
    return '🎯'
  })

  const attemptLabel = computed(() => {
    const used = options.attempts.value.length
    if (options.status.value === 'won') {
      return `${used}/${options.maxAttempts.value}`
    }
    if (options.status.value === 'lost') {
      return `X/${options.maxAttempts.value}`
    }
    return `${used}/${options.maxAttempts.value}`
  })

  const attemptPips = computed(() => {
    if (!options.attempts.value.length) return ''

    const correctIndex = options.challenge.value.answerIndex

    return options.attempts.value
      .map((idx) => (idx === correctIndex ? '🟩' : '🟥'))
      .join(' ')
  })

  const shareText = computed(() => {
    if (!isReady.value) return ''

    const lines: string[] = []
    const title = options.challenge.value.title
    const num = dayNumber.value.toString().padStart(3, '0')
    const used = options.attempts.value.length
    const max = options.maxAttempts.value

    // Line 1: Clean header
    lines.push(`🎯 Coddle #${num}`)

    // Line 2: Title in quotes
    lines.push(`"${title}"`)

    // Line 3: Blank separator
    lines.push('')

    // Line 4: Pips
    if (attemptPips.value) {
      lines.push(attemptPips.value)
    }

    // Line 5: Result
    if (options.isCorrect.value) {
      if (used === 1) {
        lines.push('First try! 🧠')
      } else {
        lines.push(`Got it in ${used}/${max} 💡`)
      }
    } else {
      lines.push(`Stumped! 🤯`)
    }

    // Line 6: CTA + URL
    lines.push('')
    lines.push('Think you know your JS? 👇')
    lines.push('coddle.dev')

    return lines.join('\n')
  })

  const disabledReason = computed(() => {
    if (options.status.value === 'playing') {
      return 'Complete the challenge to unlock sharing.'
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
