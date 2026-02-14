const MS_PER_DAY = 86_400_000

export const GAME_START_DATE = new Date(Date.UTC(2026, 1, 14)) // pivot launch: Feb 14, 2026

export function getUTCDateKey(date: Date = new Date()): string {
  const utcYear = date.getUTCFullYear()
  const utcMonth = date.getUTCMonth() + 1
  const utcDay = date.getUTCDate()

  return [utcYear, pad2(utcMonth), pad2(utcDay)].join('-')
}

export function parseUTCDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number)
  if (!year || !month || !day) {
    throw new TypeError(`Invalid UTC date key: ${key}`)
  }

  return new Date(Date.UTC(year, month - 1, day))
}

export function getGameDayIndex(
  date: Date = new Date(),
  startDate: Date = GAME_START_DATE
): number {
  const diff = toStartOfUTCDay(date).getTime() - toStartOfUTCDay(startDate).getTime()
  return Math.floor(diff / MS_PER_DAY)
}

export function toStartOfUTCDay(date: Date = new Date()): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()))
}

export function isSameGameDay(a: Date, b: Date): boolean {
  return toStartOfUTCDay(a).getTime() === toStartOfUTCDay(b).getTime()
}

function pad2(value: number): string {
  return value.toString().padStart(2, '0')
}
