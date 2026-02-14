import { computed, ref, watch } from 'vue'
import type { ChallengeStatus } from '@/composables/useChallenge'

type GameStatus = ChallengeStatus

const STORAGE_KEY = 'coddle:v2:stats'

export interface PlayerStats {
  gamesPlayed: number
  wins: number
  currentStreak: number
  maxStreak: number
  lastCompletedDayKey: string | null
  lastResult: GameStatus | null
  updatedAt: string | null
}

function createInitialStats(): PlayerStats {
  return {
    gamesPlayed: 0,
    wins: 0,
    currentStreak: 0,
    maxStreak: 0,
    lastCompletedDayKey: null,
    lastResult: null,
    updatedAt: null
  }
}

const statsState = ref<PlayerStats>(createInitialStats())
const hydrated = ref(import.meta.server)
let watcherRegistered = false

function hydrateFromStorage() {
  if (!import.meta.client || hydrated.value) {
    return
  }

  const raw = localStorage.getItem(STORAGE_KEY)
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as PlayerStats
      statsState.value = { ...parsed }
    } catch (error) {
      console.warn('[coddle] Failed to parse stats payload', error)
    }
  }

  hydrated.value = true
}

function persistStats() {
  if (!import.meta.client || !hydrated.value) {
    return
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(statsState.value))
}

export function useStats() {
  hydrateFromStorage()

  if (import.meta.client && !watcherRegistered) {
    watcherRegistered = true
    watch(
      () => statsState.value,
      () => persistStats(),
      { deep: true }
    )
  }

  const winRate = computed(() => {
    if (statsState.value.gamesPlayed === 0) {
      return 0
    }

    return Math.round((statsState.value.wins / statsState.value.gamesPlayed) * 100)
  })

  const hasCompletedToday = (dayKey: string) => statsState.value.lastCompletedDayKey === dayKey

  function recordResult(dayKey: string, status: GameStatus) {
    hydrateFromStorage()

    if (!hydrated.value) {
      return
    }

    if (hasCompletedToday(dayKey)) {
      statsState.value.lastResult = status
      return
    }

    statsState.value.gamesPlayed += 1
    statsState.value.lastCompletedDayKey = dayKey
    statsState.value.lastResult = status
    statsState.value.updatedAt = new Date().toISOString()

    if (status === 'won') {
      statsState.value.wins += 1
      statsState.value.currentStreak += 1
      if (statsState.value.currentStreak > statsState.value.maxStreak) {
        statsState.value.maxStreak = statsState.value.currentStreak
      }
    } else {
      statsState.value.currentStreak = 0
    }

    persistStats()
  }

  function resetStats() {
    statsState.value = { ...createInitialStats() }
    persistStats()
  }

  return {
    stats: statsState,
    winRate,
    recordResult,
    resetStats
  }
}
