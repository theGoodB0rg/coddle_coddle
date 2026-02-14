import { useState } from 'nuxt/app'
import { computed, onMounted, ref, watch } from 'vue'
import { getUTCDateKey, toStartOfUTCDay } from '@/utils/date'
import { getTodayChallenge, type Challenge } from '@/utils/challengeBank'

const MAX_ATTEMPTS = 3
const STORAGE_KEY_PREFIX = 'coddle:v2:challenge:'

export type ChallengeStatus = 'playing' | 'won' | 'lost'

export interface ChallengeState {
    dayKey: string
    challenge: Challenge
    attempts: number[]
    status: ChallengeStatus
    maxAttempts: number
    selectedIndex: number | null
    isRevealed: boolean
    completedAt: string | null
    hydrated: boolean
}

interface PersistedState {
    dayKey: string
    attempts: number[]
    status: ChallengeStatus
    selectedIndex: number | null
    isRevealed: boolean
    completedAt: string | null
}

function createInitialState(payload: {
    dayKey: string
    challenge: Challenge
}): ChallengeState {
    return {
        dayKey: payload.dayKey,
        challenge: payload.challenge,
        attempts: [],
        status: 'playing',
        maxAttempts: MAX_ATTEMPTS,
        selectedIndex: null,
        isRevealed: false,
        completedAt: null,
        hydrated: false
    }
}

function loadPersistedState(key: string): PersistedState | null {
    if (import.meta.server) {
        return null
    }

    try {
        const raw = localStorage.getItem(key)
        if (!raw) {
            return null
        }

        const parsed = JSON.parse(raw) as PersistedState
        if (
            !parsed.dayKey ||
            !Array.isArray(parsed.attempts) ||
            typeof parsed.status !== 'string'
        ) {
            return null
        }

        return parsed
    } catch {
        return null
    }
}

function persist(key: string, state: ChallengeState): void {
    if (import.meta.server) {
        return
    }

    const payload: PersistedState = {
        dayKey: state.dayKey,
        attempts: state.attempts,
        status: state.status,
        selectedIndex: state.selectedIndex,
        isRevealed: state.isRevealed,
        completedAt: state.completedAt
    }

    try {
        localStorage.setItem(key, JSON.stringify(payload))
    } catch (error) {
        console.warn('[coddle] Failed to persist challenge state', error)
    }
}

export function useChallenge(today: Date = new Date()) {
    const dayKey = getUTCDateKey(today)
    const challenge = getTodayChallenge(today)
    const storageKey = `${STORAGE_KEY_PREFIX}${dayKey}`

    const state = useState<ChallengeState>(
        `coddle:challenge:${dayKey}`,
        () => createInitialState({ dayKey, challenge })
    )

    // Hydrate from localStorage AFTER mount to avoid SSR mismatch
    onMounted(() => {
        if (!state.value.hydrated) {
            const saved = loadPersistedState(storageKey)
            if (saved && saved.dayKey === dayKey) {
                state.value = {
                    ...state.value,
                    attempts: saved.attempts,
                    status: saved.status,
                    selectedIndex: saved.selectedIndex,
                    isRevealed: saved.isRevealed,
                    completedAt: saved.completedAt,
                    hydrated: true
                }
            } else {
                state.value.hydrated = true
            }
        }

        // Auto-persist on changes (only after hydration)
        watch(
            () => state.value,
            () => {
                if (state.value.hydrated) {
                    persist(storageKey, state.value)
                }
            },
            { deep: true }
        )
    })

    const status = computed(() => state.value.status)
    const attempts = computed(() => state.value.attempts)
    const remainingAttempts = computed(
        () => state.value.maxAttempts - state.value.attempts.length
    )
    const isRevealed = computed(() => state.value.isRevealed)
    const currentChallenge = computed(() => state.value.challenge)
    const selectedIndex = computed(() => state.value.selectedIndex)
    const isCorrect = computed(() =>
        state.value.attempts.includes(state.value.challenge.answerIndex)
    )
    const lastAttemptCorrect = computed(() => {
        if (state.value.attempts.length === 0) return null
        const last = state.value.attempts[state.value.attempts.length - 1]
        return last === state.value.challenge.answerIndex
    })

    function selectOption(index: number): 'correct' | 'wrong' | 'ignored' {
        // Guard: already completed or invalid index
        if (state.value.status !== 'playing') {
            return 'ignored'
        }

        if (index < 0 || index >= state.value.challenge.options.length) {
            return 'ignored'
        }

        // Guard: already tried this option
        if (state.value.attempts.includes(index)) {
            return 'ignored'
        }

        state.value.selectedIndex = index
        state.value.attempts = [...state.value.attempts, index]

        const correct = index === state.value.challenge.answerIndex

        if (correct) {
            state.value.status = 'won'
            state.value.isRevealed = true
            state.value.completedAt = new Date().toISOString()
            return 'correct'
        }

        if (state.value.attempts.length >= state.value.maxAttempts) {
            state.value.status = 'lost'
            state.value.isRevealed = true
            state.value.completedAt = new Date().toISOString()
            return 'wrong'
        }

        return 'wrong'
    }

    function resetForNextDay(
        nextDate: Date = toStartOfUTCDay(new Date())
    ): void {
        const nextDayKey = getUTCDateKey(nextDate)
        const nextChallenge = getTodayChallenge(nextDate)

        state.value = createInitialState({
            dayKey: nextDayKey,
            challenge: nextChallenge
        })
        state.value.hydrated = true
    }

    return {
        state,
        status,
        attempts,
        remainingAttempts,
        isRevealed,
        isCorrect,
        lastAttemptCorrect,
        currentChallenge,
        selectedIndex,
        selectOption,
        resetForNextDay
    }
}
