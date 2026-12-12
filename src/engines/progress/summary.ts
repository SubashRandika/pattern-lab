import type { SectionId } from '@/lib/sections'
import type { Evidence } from './evidence'
import { rules } from './rules'

export const levels = ['Not Started', 'Exploring', 'Learning', 'Practicing', 'Proficient', 'Mastered'] as const
export type Level = (typeof levels)[number]

/** The rules for Learning and above arrive with the mastery model in Phase 8. */
export function levelOf(evidence: readonly Evidence[], lessonId: string): Level {
  return evidence.some((e) => e.lessonId === lessonId) ? 'Exploring' : 'Not Started'
}

/** Learners complete sections 1 to 7 themselves. The last two are complete when their results are good enough. */
export function completedSections(evidence: readonly Evidence[], lessonId: string): Set<SectionId> {
  const done = new Set(evidence.flatMap((e) => (e.type === 'section-completed' && e.lessonId === lessonId ? [e.section] : [])))
  if ((bestScore(evidence, lessonId) ?? 0) >= rules.passScore) done.add('assessment')
  if (challengeStatus(evidence, lessonId).passed) done.add('challenge')
  return done
}

/** The best assessment score, in percent, or null before the first attempt. */
export function bestScore(evidence: readonly Evidence[], lessonId: string): number | null {
  const scores = evidence.flatMap((e) => (e.type === 'assessment-submitted' && e.lessonId === lessonId ? [e.score] : []))
  return scores.length === 0 ? null : Math.max(...scores)
}

export type ChallengeStatus = {
  /** Every check has passed at least once. */
  passed: boolean
  /** Every check has passed without the solution's help. */
  passedAlone: boolean
  /** The try that passed the most checks. */
  best: { passed: number; total: number } | null
  failedTries: number
  solutionShown: boolean
  /** A pass would not yet show that the learner can do it alone: they saw the solution, and have not started again on a later day. */
  assisted: boolean
}

export function challengeStatus(evidence: readonly Evidence[], lessonId: string): ChallengeStatus {
  const mine = evidence.filter((e) => e.lessonId === lessonId)
  const runs = mine.filter((e) => e.type === 'challenge-run')
  const lastDay = (type: Evidence['type']) => mine.filter((e) => e.type === type).map((e) => e.localDay).sort().at(-1)
  const shownOn = lastDay('solution-revealed')
  const startedOn = lastDay('challenge-started')
  const best = runs.toSorted((a, b) => b.passed / b.total - a.passed / a.total)[0]
  return {
    passed: runs.some((e) => e.passed === e.total),
    passedAlone: runs.some((e) => e.passed === e.total && !e.assisted),
    best: best ? { passed: best.passed, total: best.total } : null,
    failedTries: runs.filter((e) => e.passed < e.total).length,
    solutionShown: shownOn !== undefined,
    assisted: shownOn !== undefined && (startedOn === undefined || startedOn <= shownOn),
  }
}

/** Newest first. */
export function recentActivity(evidence: readonly Evidence[], limit: number): Evidence[] {
  return evidence.toSorted((a, b) => b.at.localeCompare(a.at)).slice(0, limit)
}
