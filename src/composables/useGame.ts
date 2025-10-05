import { useState } from 'nuxt/app'
import { computed, ref, watch } from 'vue'
import { getUTCDateKey, toStartOfUTCDay } from '@/utils/date'
import { getTodayWord, isValidWord, WordEntry } from '@/utils/wordlist'

const MAX_GUESSES = 6
const WORD_LENGTH = 5
const STORAGE_KEY_PREFIX = 'coddle:v1:game:'

export type LetterScore = 'correct' | 'present' | 'absent'
export type GameStatus = 'playing' | 'won' | 'lost'
export type SubmissionError = 'not-enough-letters' | 'not-in-word-list' | 'already-complete'

export interface GameState {
  dayKey: string
  solution: WordEntry
  guesses: string[]
  evaluations: LetterScore[][]
  currentGuess: string
  status: GameStatus
  keyboardHints: Record<string, LetterScore>
  maxGuesses: number
  maxLetters: number
  completedAt: string | null
  hydrated: boolean
}

interface PersistedState {
  dayKey: string
  guesses: string[]
  evaluations: LetterScore[][]
  currentGuess: string
  status: GameStatus
  keyboardHints: Record<string, LetterScore>
  completedAt: string | null
}

export function useGame(today: Date = new Date()) {
  const solution = getTodayWord(today)
  const dayKey = getUTCDateKey(today)
  const storageKey = STORAGE_KEY_PREFIX + dayKey

  const state = useState<GameState>('coddle:game', () => createInitialState({ dayKey, solution }))

  if (state.value.dayKey !== dayKey || state.value.solution.word !== solution.word) {
    Object.assign(state.value, createInitialState({ dayKey, solution }))
  }

  if (import.meta.client && !state.value.hydrated) {
    const persisted = loadPersistedState(storageKey)
    if (persisted && persisted.dayKey === dayKey) {
      Object.assign(state.value, {
        ...state.value,
        ...persisted,
        solution,
        hydrated: true
      })
    } else {
      state.value.hydrated = true
    }
  }

  const submissionError = ref<SubmissionError | null>(null)
  const lastSubmittedGuess = ref<string | null>(null)

  const guesses = computed(() => state.value.guesses)
  const evaluations = computed(() => state.value.evaluations)
  const status = computed(() => state.value.status)
  const currentGuess = computed(() => state.value.currentGuess)
  const keyboardHints = computed(() => state.value.keyboardHints)
  const remainingGuesses = computed(() => state.value.maxGuesses - state.value.guesses.length)
  const solved = computed(() => status.value === 'won')
  const exhausted = computed(() => status.value !== 'playing')

  function inputLetter(rawLetter: string) {
    if (status.value !== 'playing') {
      submissionError.value = 'already-complete'
      return
    }

    const normalized = normalizeLetter(rawLetter)
    if (!normalized) {
      return
    }

    if (state.value.currentGuess.length >= state.value.maxLetters) {
      return
    }

    state.value.currentGuess += normalized
    persist(storageKey, state.value)
  }

  function removeLetter() {
    if (status.value !== 'playing') {
      return
    }

    if (state.value.currentGuess.length === 0) {
      return
    }

    state.value.currentGuess = state.value.currentGuess.slice(0, -1)
    persist(storageKey, state.value)
  }

  function submitGuess() {
    submissionError.value = null

    if (status.value !== 'playing') {
      submissionError.value = 'already-complete'
      return false
    }

    const guess = state.value.currentGuess.toUpperCase()

    if (guess.length !== state.value.maxLetters) {
      submissionError.value = 'not-enough-letters'
      return false
    }

    if (!isValidWord(guess)) {
      submissionError.value = 'not-in-word-list'
      return false
    }

    const evaluation = evaluateGuess(guess, state.value.solution.word)
    const updatedGuesses = [...state.value.guesses, guess]
    const updatedEvaluations = [...state.value.evaluations, evaluation]
    const updatedKeyboardHints = deriveKeyboardHints(state.value.keyboardHints, guess, evaluation)

    state.value.guesses = updatedGuesses
    state.value.evaluations = updatedEvaluations
    state.value.keyboardHints = updatedKeyboardHints
    state.value.currentGuess = ''
    lastSubmittedGuess.value = guess

    if (evaluation.every((score) => score === 'correct')) {
      state.value.status = 'won'
      state.value.completedAt = new Date().toISOString()
    } else if (state.value.guesses.length >= state.value.maxGuesses) {
      state.value.status = 'lost'
      state.value.completedAt = new Date().toISOString()
    }

    persist(storageKey, state.value)

    return true
  }

  function resetForNextDay(nextDate: Date = toStartOfUTCDay(new Date())) {
    const nextDayKey = getUTCDateKey(nextDate)
    const nextSolution = getTodayWord(nextDate)
    const nextStorageKey = STORAGE_KEY_PREFIX + nextDayKey

    Object.assign(state.value, createInitialState({ dayKey: nextDayKey, solution: nextSolution }))
    submissionError.value = null
    lastSubmittedGuess.value = null

    if (import.meta.client) {
      localStorage.removeItem(storageKey)
      persist(nextStorageKey, state.value)
    }
  }

  if (import.meta.client) {
    watch(
      () => ({
        dayKey: state.value.dayKey,
        guesses: state.value.guesses,
        evaluations: state.value.evaluations,
        currentGuess: state.value.currentGuess,
        status: state.value.status,
        keyboardHints: state.value.keyboardHints,
        completedAt: state.value.completedAt
      }),
      () => {
        if (!state.value.hydrated) {
          return
        }

        persist(storageKey, state.value)
      },
      { deep: true }
    )
  }

  return {
    state,
    guesses,
    evaluations,
    status,
    currentGuess,
    keyboardHints,
    remainingGuesses,
    solved,
    exhausted,
    submissionError,
    lastSubmittedGuess,
    dayKey,
    solution: computed(() => state.value.solution),
    inputLetter,
    removeLetter,
    submitGuess,
    resetForNextDay
  }
}

function createInitialState(payload: { dayKey: string; solution: WordEntry }): GameState {
  return {
    dayKey: payload.dayKey,
    solution: payload.solution,
    guesses: [],
    evaluations: [],
    currentGuess: '',
    status: 'playing',
    keyboardHints: {},
    maxGuesses: MAX_GUESSES,
    maxLetters: WORD_LENGTH,
    completedAt: null,
    hydrated: import.meta.client ? false : true
  }
}

function loadPersistedState(key: string): PersistedState | null {
  if (!import.meta.client) {
    return null
  }

  const raw = localStorage.getItem(key)
  if (!raw) {
    return null
  }

  try {
    const parsed = JSON.parse(raw) as PersistedState
    return parsed
  } catch (error) {
    console.warn('[coddle] Failed to parse persisted game state', error)
    return null
  }
}

function persist(key: string, state: GameState) {
  if (!import.meta.client || !state.hydrated) {
    return
  }

  const payload: PersistedState = {
    dayKey: state.dayKey,
    guesses: state.guesses,
    evaluations: state.evaluations,
    currentGuess: state.currentGuess,
    status: state.status,
    keyboardHints: state.keyboardHints,
    completedAt: state.completedAt
  }

  try {
    localStorage.setItem(key, JSON.stringify(payload))
  } catch (error) {
    console.warn('[coddle] Failed to persist game state', error)
  }
}

function evaluateGuess(guess: string, solution: string): LetterScore[] {
  const result: LetterScore[] = Array.from({ length: WORD_LENGTH }, () => 'absent')
  const solutionLetters = solution.split('')
  const remainingLetterCounts = new Map<string, number>()

  for (let index = 0; index < WORD_LENGTH; index += 1) {
    const guessLetter = guess[index]
    const solutionLetter = solutionLetters[index]

    if (guessLetter === solutionLetter) {
      result[index] = 'correct'
    } else {
      const currentCount = remainingLetterCounts.get(solutionLetter) ?? 0
      remainingLetterCounts.set(solutionLetter, currentCount + 1)
    }
  }

  for (let index = 0; index < WORD_LENGTH; index += 1) {
    if (result[index] === 'correct') {
      continue
    }

    const guessLetter = guess[index]
    const available = remainingLetterCounts.get(guessLetter)

    if (available && available > 0) {
      result[index] = 'present'
      remainingLetterCounts.set(guessLetter, available - 1)
    }
  }

  return result
}

function deriveKeyboardHints(
  currentHints: Record<string, LetterScore>,
  guess: string,
  evaluation: LetterScore[]
): Record<string, LetterScore> {
  const priority: Record<LetterScore, number> = {
    correct: 3,
    present: 2,
    absent: 1
  }

  const nextHints = { ...currentHints }

  for (let index = 0; index < guess.length; index += 1) {
    const letter = guess[index]
    const score = evaluation[index]
    const existingScore = nextHints[letter]

    if (!existingScore || priority[score] > priority[existingScore]) {
      nextHints[letter] = score
    }
  }

  return nextHints
}

function normalizeLetter(input: string): string | null {
  if (!input) {
    return null
  }

  const match = input
    .trim()
    .toUpperCase()
    .match(/^[A-Z]$/)
  return match ? match[0] : null
}
