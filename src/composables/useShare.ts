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
  streak: ComputedRef<number>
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
    const streak = options.streak.value

    // Build header text: "Coddle #123"
    const headerText = `Coddle  #${num}`

    // Calculate box width based on header length (padding: 2 spaces on each side)
    // "│  Coddle  #123  │"
    const contentWidth = headerText.length + 4
    const topBorder = `┌${'─'.repeat(contentWidth)}┐`
    const separator = `├${'─'.repeat(contentWidth)}┤`
    const bottomBorder = `└${'─'.repeat(contentWidth)}┘`

    lines.push(topBorder)

    // Line 1: Header
    // Center the header text
    const padTotal = contentWidth - headerText.length
    const padLeft = Math.floor(padTotal / 2)
    const padRight = padTotal - padLeft
    lines.push(`│${' '.repeat(padLeft)}${headerText}${' '.repeat(padRight)}│`)

    lines.push(separator)

    // Line 2: Results (x x ✓)
    // Map attempts to symbols: pass = ✓, fail = x
    // If status is 'lost', all attempts are used and incorrect?
    // Wait, let's look at logic.
    // attempts array contains indices of selected options.
    // correctIndex is known.
    const correctIndex = options.challenge.value.answerIndex
    const results = options.attempts.value.map((idx) => (idx === correctIndex ? '✓' : 'x'))

    // If lost, the last attempt was wrong.
    // Just map attempts as they are.
    // If not correct yet (playing), we shouldn't be here (isReady check).

    // Center the results
    const resultsStr = results.join('   ') // 3 spaces between for readability
    const rPadTotal = contentWidth - resultsStr.length
    const rPadLeft = Math.floor(rPadTotal / 2)
    const rPadRight = rPadTotal - rPadLeft
    lines.push(`│${' '.repeat(rPadLeft)}${resultsStr}${' '.repeat(rPadRight)}│`)

    lines.push(separator)

    // Line 3: Streak
    const streakText = `Streak: ${streak}🔥`
    const sPadTotal = contentWidth - streakText.length // Note: emojis can mess up length if not careful, but usually count as 2 chars visually, 1-2 in string length.
    // JS string length for emoji is 2 (surrogate pair). Monospace fonts often render emoji as 2 chars wide.
    // Let's assume standard terminal rendering.
    // length of '🔥' is 2. visual width is 2.
    // 'Stream: 5' (length 9) + '🔥' (length 2) = 11 chars string length.
    // Verify visual alignment.
    // If string length is used, it might be fine if emoji is 2 chars.
    // Let's rely on string iterator or spread for length if needed, but simple length is usually okay for simple emojis.

    // Centering streak
    const sPadLeft = Math.floor(sPadTotal / 2)
    const sPadRight = sPadTotal - sPadLeft
    lines.push(`│${' '.repeat(sPadLeft)}${streakText}${' '.repeat(sPadRight)}│`)

    lines.push(bottomBorder)
    lines.push('thegoodb0rg.github.io/coddle_coddle')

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
