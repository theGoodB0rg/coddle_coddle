import { describe, expect, it } from 'vitest'
import {
  GAME_START_DATE,
  getGameDayIndex,
  getUTCDateKey,
  isSameGameDay,
  parseUTCDateKey,
  toStartOfUTCDay
} from '@/utils/date'

describe('date utilities', () => {
  it('formats UTC date keys', () => {
    const key = getUTCDateKey(new Date(Date.UTC(2025, 9, 4)))
    expect(key).toBe('2025-10-04')
  })

  it('parses UTC date keys', () => {
    const parsed = parseUTCDateKey('2025-10-05')
    expect(parsed.getUTCFullYear()).toBe(2025)
    expect(parsed.getUTCMonth()).toBe(9)
    expect(parsed.getUTCDate()).toBe(5)
  })

  it('normalizes to start of day in UTC', () => {
    const date = new Date('2025-10-05T13:37:42.000Z')
    const start = toStartOfUTCDay(date)

    expect(start.getUTCHours()).toBe(0)
    expect(start.getUTCMinutes()).toBe(0)
  })

  it('computes consistent game day index', () => {
    const index = getGameDayIndex(new Date(Date.UTC(2026, 1, 16)))
    expect(index).toBe(2)
  })

  it('compares game days via UTC', () => {
    const dayA = new Date('2025-10-05T00:00:00Z')
    const dayB = new Date('2025-10-05T23:59:59Z')
    expect(isSameGameDay(dayA, dayB)).toBe(true)
  })

  it('starts index at zero on the start date', () => {
    expect(getGameDayIndex(GAME_START_DATE)).toBe(0)
  })
})
