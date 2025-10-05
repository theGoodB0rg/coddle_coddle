import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { Ref } from 'vue'
import type { WordEntry } from '@/utils/wordlist'

const stateMap = new Map<string, Ref<unknown>>()

vi.mock('nuxt/app', () => ({
  useState<T>(key: string, init: () => T) {
    if (!stateMap.has(key)) {
      stateMap.set(key, ref(init()) as Ref<unknown>)
    }
    return stateMap.get(key) as Ref<T>
  }
}))

const {
  baseSolution,
  alternateSolution,
  getTodayWordMock,
  isValidWordMock
} = vi.hoisted(() => {
  const baseSolution: WordEntry = {
    word: 'STACK',
    category: 'concept',
    difficulty: 2,
    definition: 'A LIFO data structure'
  }

  const alternateSolution: WordEntry = {
    word: 'ARRAY',
    category: 'concept',
    difficulty: 1,
    definition: 'A contiguous list of values'
  }

  const getTodayWordMock = vi.fn(() => baseSolution)
  const isValidWordMock = vi.fn((word: string) => word === baseSolution.word || word === 'BYTES')

  return {
    baseSolution,
    alternateSolution,
    getTodayWordMock,
    isValidWordMock
  }
})

vi.mock('@/utils/wordlist', async () => {
  const actual = await vi.importActual<typeof import('@/utils/wordlist')>('@/utils/wordlist')

  return {
    ...actual,
    getTodayWord: getTodayWordMock,
    isValidWord: isValidWordMock
  }
})

import { useGame } from '@/composables/useGame'

const testDate = new Date(Date.UTC(2025, 9, 5))

function typeWord(api: ReturnType<typeof useGame>, word: string) {
  word.split('').forEach((letter) => api.inputLetter(letter))
}

beforeEach(() => {
  stateMap.clear()
  getTodayWordMock.mockReset()
  isValidWordMock.mockReset()

  getTodayWordMock.mockImplementation(() => baseSolution)
  isValidWordMock.mockImplementation((word: string) => word === baseSolution.word || word === 'BYTES')
})

describe('useGame composable', () => {
  it('accepts letter input, normalizes case, and allows removal', () => {
    const game = useGame(testDate)

    game.inputLetter('s')
    game.inputLetter('t')
    game.inputLetter('1')
    game.inputLetter('a')

    expect(game.currentGuess.value).toBe('STA')

    game.removeLetter()
    expect(game.currentGuess.value).toBe('ST')

    game.inputLetter('c')
    game.inputLetter('k')

    expect(game.currentGuess.value).toBe('STCK')
    expect(game.submissionError.value).toBeNull()
  })

  it('blocks submissions when the guess is incomplete', () => {
    const game = useGame(testDate)

    typeWord(game, 'STA')
    const submitted = game.submitGuess()

    expect(submitted).toBe(false)
    expect(game.submissionError.value).toBe('not-enough-letters')
    expect(game.status.value).toBe('playing')
  })

  it('rejects guesses that are not in the word list', () => {
    const game = useGame(testDate)

    typeWord(game, 'CODES')
    const submitted = game.submitGuess()

    expect(submitted).toBe(false)
    expect(game.submissionError.value).toBe('not-in-word-list')
    expect(game.guesses.value).toHaveLength(0)
  })

  it('marks the game as won when the solution is guessed', () => {
    const game = useGame(testDate)

    typeWord(game, baseSolution.word)
    const submitted = game.submitGuess()

    expect(submitted).toBe(true)
    expect(game.status.value).toBe('won')
    expect(game.guesses.value).toEqual([baseSolution.word])
    expect(game.evaluations.value[0]).toEqual(['correct', 'correct', 'correct', 'correct', 'correct'])
    expect(game.lastSubmittedGuess.value).toBe(baseSolution.word)
    expect(game.state.value.completedAt).not.toBeNull()
  })

  it('marks the game as lost after exhausting all guesses', () => {
    const game = useGame(testDate)
    const losingWord = 'BYTES'

    for (let attempt = 0; attempt < game.state.value.maxGuesses; attempt += 1) {
      typeWord(game, losingWord)
      const submitted = game.submitGuess()
      expect(submitted).toBe(true)
    }

    expect(game.status.value).toBe('lost')
    expect(game.guesses.value).toHaveLength(game.state.value.maxGuesses)
    expect(game.state.value.completedAt).not.toBeNull()
  })

  it('resets to a new solution when moving to the next day', () => {
    getTodayWordMock
      .mockImplementationOnce(() => baseSolution)
      .mockImplementationOnce(() => alternateSolution)

    const game = useGame(testDate)

    typeWord(game, baseSolution.word)
    game.submitGuess()

    game.resetForNextDay(new Date(Date.UTC(2025, 9, 6)))

    expect(game.state.value.dayKey).toBe('2025-10-06')
    expect(game.solution.value.word).toBe(alternateSolution.word)
    expect(game.status.value).toBe('playing')
    expect(game.guesses.value).toHaveLength(0)
    expect(game.lastSubmittedGuess.value).toBeNull()
    expect(game.submissionError.value).toBeNull()
  })
})
