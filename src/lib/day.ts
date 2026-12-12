// Days are kept as YYYY-MM-DD in the learner's own calendar. Sums use UTC, where every day has 24 hours.

const dayLength = 86_400_000
const toTime = (day: string) => Date.parse(`${day}T00:00:00.000Z`)

/** Whether the text is a day that exists. */
export function isDay(text: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(toTime(text)) && addDays(text, 0) === text
}

export const addDays = (day: string, days: number): string => new Date(toTime(day) + days * dayLength).toISOString().slice(0, 10)

/** Negative when `to` comes first. */
export const daysBetween = (from: string, to: string): number => (toTime(to) - toTime(from)) / dayLength

/** A moment as a day in the learner's calendar. */
export function toLocalDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export const today = (): string => toLocalDay(new Date())

const near: Record<number, string> = { [-1]: 'Yesterday', 0: 'Today', 1: 'Tomorrow' }

/** A day as a date, such as 5 Jan 2026. */
export const formatDay = (day: string): string => new Date(toTime(day)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

/** Turns a day into words, such as Yesterday when it is near. */
export function describeDay(day: string, now = new Date()): string {
  return near[daysBetween(toLocalDay(now), day)] ?? formatDay(day)
}

/** The short name of a day, such as Mon. */
export const weekday = (day: string): string => new Date(toTime(day)).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' })
