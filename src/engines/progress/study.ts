import { addDays, daysBetween } from '@/lib/day'
import type { Evidence } from './evidence'
import { rules } from './rules'

/** Study is work that can show learning. Opening a page, or reading a solution, is not. */
const isStudy = (e: Evidence) => e.type === 'section-completed' || e.type === 'assessment-submitted' || e.type === 'challenge-run'

/** The days with any study, oldest first. */
export const studyDays = (evidence: readonly Evidence[]): string[] => [...new Set(evidence.filter(isStudy).map((e) => e.localDay))].sort()

export type Streak = { current: number; longest: number; /** Studied today already. */ today: boolean }

/** Study days in a row. A streak is kept until the end of the day after the last one. */
export function streak(evidence: readonly Evidence[], today: string): Streak {
  const days = studyDays(evidence).filter((day) => day <= today)
  let run = 0
  let longest = 0
  days.forEach((day, i) => {
    run = i > 0 && daysBetween(days[i - 1]!, day) === 1 ? run + 1 : 1
    longest = Math.max(longest, run)
  })
  const last = days.at(-1)
  return { current: last && daysBetween(last, today) <= 1 ? run : 0, longest, today: last === today }
}

const latestAssessment = (evidence: readonly Evidence[], lessonId: string) =>
  evidence.filter((e) => e.type === 'assessment-submitted').findLast((e) => e.lessonId === lessonId)

/** The ids of questions answered wrongly in the latest assessment. */
export const missedQuestions = (evidence: readonly Evidence[], lessonId: string): readonly string[] => latestAssessment(evidence, lessonId)?.wrong ?? []

export type Revision = { due: string; because: 'time' | 'mistakes' }

/**
 * When to come back to a lesson, or null before the learner has practised it.
 * Coming back when it is due moves on to the next, longer interval.
 */
export function revision(evidence: readonly Evidence[], lessonId: string): Revision | null {
  const mine = evidence.filter((e) => e.lessonId === lessonId)
  const practised = mine.find((e) => e.type === 'assessment-submitted' || (e.type === 'challenge-run' && e.passed > 0))
  if (!practised) return null
  const days = studyDays(mine).filter((day) => day >= practised.localDay)
  let last = days[0]!
  let interval = 0
  for (const day of days.slice(1)) {
    if (daysBetween(last, day) >= rules.revisionDays[interval]!) interval = Math.min(interval + 1, rules.revisionDays.length - 1)
    last = day
  }
  const due = addDays(last, rules.revisionDays[interval]!)
  const latest = latestAssessment(mine, lessonId)
  if (latest && latest.wrong.length > 0) {
    const retry = addDays(latest.localDay, rules.revisionDaysAfterMistakes)
    if (retry < due) return { due: retry, because: 'mistakes' }
  }
  return { due, because: 'time' }
}

/** The day `holds` first became true. Only for things that stay true, such as having reached a level. */
export function firstDay(evidence: readonly Evidence[], holds: (evidence: readonly Evidence[]) => boolean): string | null {
  if (!holds(evidence)) return null
  let from = 0
  let to = evidence.length
  while (from < to) {
    const middle = (from + to) >> 1
    if (holds(evidence.slice(0, middle))) to = middle
    else from = middle + 1
  }
  return evidence[from - 1]?.localDay ?? null
}
