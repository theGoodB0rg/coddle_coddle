import rawChallenges from '~/static-data/challenges.json'
import { getGameDayIndex } from '~/utils/date'

export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Challenge {
  id: number
  language: string
  title: string
  code: string
  options: string[]
  answerIndex: number
  difficulty: Difficulty
  explanation: string
  tags: string[]
}

const CHALLENGE_LIST: Challenge[] = rawChallenges.map((entry) => ({
  id: entry.id,
  language: entry.language,
  title: entry.title,
  code: entry.code,
  options: [...entry.options],
  answerIndex: entry.answerIndex,
  difficulty: entry.difficulty as Difficulty,
  explanation: entry.explanation,
  tags: [...entry.tags]
}))

const CHALLENGE_MAP = new Map(CHALLENGE_LIST.map((c) => [c.id, c]))

export function getChallengeList(): readonly Challenge[] {
  return CHALLENGE_LIST
}

export function getChallengeById(id: number): Challenge | undefined {
  return CHALLENGE_MAP.get(id)
}

export function getTodayChallenge(date: Date = new Date()): Challenge {
  const index = modulo(getGameDayIndex(date), CHALLENGE_LIST.length)
  return CHALLENGE_LIST[index]
}

export function modulo(dividend: number, divisor: number): number {
  const remainder = dividend % divisor
  return remainder >= 0 ? remainder : remainder + divisor
}
