import rawWordList from '~/static-data/words.json'
import { getGameDayIndex } from '~/utils/date'

type WordCategory = 'concept' | 'language' | 'tool' | 'action'

export interface WordEntry {
  word: string
  category: WordCategory
  difficulty: number
  definition: string
}

const WORD_LIST: WordEntry[] = rawWordList.map((entry) => ({
  word: entry.word.toUpperCase(),
  category: entry.category as WordCategory,
  difficulty: entry.difficulty,
  definition: entry.definition
}))

const WORD_SET = new Set(WORD_LIST.map((entry) => entry.word))

export function getWordList(): readonly WordEntry[] {
  return WORD_LIST
}

export function getWordEntry(word: string): WordEntry | undefined {
  return WORD_LIST.find((entry) => entry.word === normalizeWord(word))
}

export function isValidWord(word: string): boolean {
  const normalized = normalizeWord(word)
  return normalized.length === 5 && WORD_SET.has(normalized)
}

export function getTodayWord(date: Date = new Date()): WordEntry {
  const index = modulo(getGameDayIndex(date), WORD_LIST.length)
  return WORD_LIST[index]
}

export function modulo(dividend: number, divisor: number): number {
  const remainder = dividend % divisor
  return remainder >= 0 ? remainder : remainder + divisor
}

function normalizeWord(word: string): string {
  return word.trim().toUpperCase()
}
