import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick, ref } from 'vue'
import type { Ref } from 'vue'
import IndexPage from '@/pages/index.vue'
import CoddleBoard from '@/components/CoddleBoard.vue'
import Keyboard from '@/components/Keyboard.vue'

type RefValue<T> = Ref<T>

const stateMap = new Map<string, RefValue<unknown>>()

vi.mock('nuxt/app', () => ({
  useState<T>(key: string, init: () => T) {
    if (!stateMap.has(key)) {
      stateMap.set(key, ref(init()) as RefValue<T>)
    }
    return stateMap.get(key) as RefValue<T>
  },
  useHead: vi.fn(),
  useRuntimeConfig: () => ({
    public: {
      siteUrl: 'https://coddle.dev'
    }
  })
}))

vi.mock('@/utils/seo', () => ({
  buildSeoHead: vi.fn(() => ({})),
  createGameJsonLd: vi.fn(() => ({})),
  createWebSiteJsonLd: vi.fn(() => ({}))
}))

vi.mock('@/composables/useStats', () => {
  const { computed, ref } = require('vue')

  const stats = ref({
    gamesPlayed: 0,
    wins: 0,
    currentStreak: 0,
    maxStreak: 0,
    lastCompletedDayKey: null,
    lastResult: null,
    updatedAt: null
  })

  return {
    useStats: () => ({
      stats,
      winRate: computed(() => 0),
      recordResult: vi.fn(),
      resetStats: vi.fn()
    })
  }
})

vi.mock('@/composables/useShare', () => {
  const { computed, ref } = require('vue')

  return {
    useShare: vi.fn(() => {
  const shareStatus = ref('idle') as Ref<'idle' | 'copied' | 'shared' | 'error'>
      const pending = ref(false)

      return {
        share: vi.fn(async () => true),
        shareText: computed(() => 'Coddle share text'),
        shareStatus,
        pending,
        disabledReason: computed(() => null),
        isReady: computed(() => true),
        dayNumber: computed(() => 1),
        resetStatus: vi.fn()
      }
    })
  }
})

vi.mock('@/composables/useGame', () => {
  const { computed, ref } = require('vue')

  const state = ref({
    dayKey: '2025-10-05',
    solution: {
      word: 'STACK',
      category: 'concept',
      difficulty: 2,
      definition: 'A LIFO data structure'
    },
    guesses: [] as string[],
    evaluations: [] as Array<Array<'correct' | 'present' | 'absent'>>,
    currentGuess: '',
    status: 'playing' as 'playing' | 'won' | 'lost',
    keyboardHints: {} as Record<string, 'correct' | 'present' | 'absent'>,
    maxGuesses: 6,
    maxLetters: 5,
    completedAt: null as string | null,
    hydrated: true
  })

  const submissionError = ref(null) as Ref<
    'not-enough-letters' | 'not-in-word-list' | 'already-complete' | null
  >
  const lastSubmittedGuess = ref(null) as Ref<string | null>

  const guesses = computed(() => state.value.guesses)
  const evaluations = computed(() => state.value.evaluations)
  const status = computed(() => state.value.status)
  const currentGuess = computed(() => state.value.currentGuess)
  const keyboardHints = computed(() => state.value.keyboardHints)

  const inputLetter = (letter: string) => {
    state.value.currentGuess += letter
    submissionError.value = null
  }

  const removeLetter = () => {
    if (!state.value.currentGuess) {
      return
    }
    state.value.currentGuess = state.value.currentGuess.slice(0, -1)
  }

  const submitGuess = () => {
    if (state.value.currentGuess.length !== state.value.maxLetters) {
      submissionError.value = 'not-enough-letters'
      return false
    }

    const guess = state.value.currentGuess
    const evaluation = Array.from({ length: state.value.maxLetters }, () => 'absent' as const)

    state.value.guesses = [...state.value.guesses, guess]
    state.value.evaluations = [...state.value.evaluations, evaluation]
    state.value.currentGuess = ''
    lastSubmittedGuess.value = guess

    return true
  }

  const resetForNextDay = vi.fn()

  return {
    useGame: () => ({
      state,
      guesses,
      evaluations,
      status,
      currentGuess,
      keyboardHints,
      remainingGuesses: computed(() => state.value.maxGuesses - state.value.guesses.length),
      solved: computed(() => status.value === 'won'),
      exhausted: computed(() => status.value !== 'playing'),
      submissionError,
      lastSubmittedGuess,
      dayKey: '2025-10-05',
      solution: computed(() => state.value.solution),
      inputLetter,
      removeLetter,
      submitGuess,
      resetForNextDay
    })
  }
})

describe('Home page gameplay flow', () => {
  beforeEach(() => {
    stateMap.clear()
  })

  it('renders typed letters into the board tiles', async () => {
    const wrapper = mount(IndexPage, {
      global: {
        components: {
          CoddleBoard,
          Keyboard
        },
        stubs: {
          Modal: {
            template: '<div><slot /><slot name="footer" /></div>'
          },
          ShareButton: {
            props: ['status', 'pending', 'disabled', 'message'],
            template: '<button type="button" data-test="share-button"></button>'
          }
        }
      }
    })

    const firstRowLetters = () =>
      wrapper
        .findAll('[role="gridcell"]')
        .slice(0, 5)
        .map((tile) => tile.text())

    expect(firstRowLetters()).toEqual(['', '', '', '', ''])

    const letterButton = wrapper
      .findAll('button')
      .find((button) => button.text().trim() === 'A')

    expect(letterButton).toBeDefined()

    await letterButton!.trigger('click')
    await nextTick()

    expect(firstRowLetters()[0]).toBe('A')

    await letterButton!.trigger('click')
    await nextTick()

    expect(firstRowLetters().slice(0, 2)).toEqual(['A', 'A'])

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'B' }))
    await nextTick()

    expect(firstRowLetters().slice(0, 3)).toEqual(['A', 'A', 'B'])
  })
})
