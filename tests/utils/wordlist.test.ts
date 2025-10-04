import { describe, expect, it } from 'vitest'
import { GAME_START_DATE, getGameDayIndex } from '@/utils/date'
import { getTodayWord, getWordEntry, getWordList, isValidWord, modulo } from '@/utils/wordlist'

describe('wordlist utilities', () => {
  it('returns the seeded word list', () => {
    const list = getWordList()

    expect(list.length).toBeGreaterThan(0)
    expect(list[0]).toMatchObject({ word: 'STACK' })
  })

  it('normalizes lookups and validation', () => {
    expect(isValidWord('stack')).toBe(true)
    expect(isValidWord('Stack')).toBe(true)
    expect(isValidWord('HELLO')).toBe(false)

    expect(getWordEntry('queue')?.word).toBe('QUEUE')
  })

  it('returns deterministic daily word based on UTC day index', () => {
    const todayWord = getTodayWord(GAME_START_DATE)
    expect(todayWord.word).toBe('STACK')

    const dayTwo = new Date(GAME_START_DATE.getTime() + 86_400_000)
    expect(getGameDayIndex(dayTwo)).toBe(1)
    expect(getTodayWord(dayTwo).word).toBe('QUEUE')
  })

  it('handles modulo for negative inputs', () => {
    expect(modulo(-1, 5)).toBe(4)
  })
})
