import { learningSections, type LessonShape, type SectionId } from '@/lib/sections'
import type { Evidence } from './evidence'
import { rules } from './rules'
import { bestScore, challengeStatus, completedSections } from './summary'

/** Lowest first. */
export const levels = ['Not Started', 'Exploring', 'Learning', 'Practicing', 'Proficient', 'Mastered'] as const
export type Level = (typeof levels)[number]

/** One thing a level requires, and how far the learner is with it. */
export type Need = { done: boolean } & (
  | { kind: 'open' }
  | { kind: 'sections'; completed: number; needed: number; /** Before the assessment. */ total: number; next: SectionId | null }
  | { kind: 'practice' }
  | { kind: 'score'; best: number | null }
  | { kind: 'challenge'; assisted: boolean }
)

/** The highest level a lesson offers. Mastered has to be proven in a challenge, and some lessons have none. */
export const topLevel = (lesson: LessonShape): Level => (lesson.sections.includes('challenge') ? 'Mastered' : 'Proficient')

/** What each level requires, from PRD section 5. Nothing here can become untrue again, so a level never goes down. */
function needsOf(level: Level, evidence: readonly Evidence[], lesson: LessonShape): Need[] {
  const lessonId = lesson.id
  const learning = learningSections(lesson)
  const mine = evidence.filter((e) => e.lessonId === lessonId)
  const sectionsNeed = (needed: number): Need => {
    const done = completedSections(mine, lessonId)
    const completed = learning.filter((s) => done.has(s.id)).length
    return { kind: 'sections', done: completed >= needed, completed, needed, total: learning.length, next: learning.find((s) => !done.has(s.id))?.id ?? null }
  }
  switch (level) {
    case 'Not Started': return []
    case 'Exploring': return [{ kind: 'open', done: mine.length > 0 }]
    case 'Learning': return [sectionsNeed(rules.sectionsForLearning)]
    case 'Practicing': return [{ kind: 'practice', done: mine.some((e) => e.type === 'assessment-submitted' || (e.type === 'challenge-run' && e.passed > 0)) }]
    case 'Proficient': {
      const best = bestScore(mine, lessonId)
      return [sectionsNeed(learning.length), { kind: 'score', done: best !== null && best >= rules.passScore, best }]
    }
    case 'Mastered': {
      const { passedAlone, assisted } = challengeStatus(mine, lessonId)
      return [...needsOf('Proficient', mine, lesson), { kind: 'challenge', done: passedAlone, assisted }]
    }
  }
}

/** The levels a lesson offers, lowest first. */
export const offeredLevels = (lesson: LessonShape): readonly Level[] => levels.slice(0, levels.indexOf(topLevel(lesson)) + 1)

/** The highest level whose needs are all met. A learner who already knows a pattern may skip the ones below it. */
export function levelOf(evidence: readonly Evidence[], lesson: LessonShape): Level {
  return offeredLevels(lesson).findLast((level) => needsOf(level, evidence, lesson).every((need) => need.done)) ?? 'Not Started'
}

export const hasReached = (level: Level, target: Level) => levels.indexOf(level) >= levels.indexOf(target)

/** The level after the current one and what it takes, or null at the highest one. */
export function nextLevel(evidence: readonly Evidence[], lesson: LessonShape): { level: Level; needs: Need[] } | null {
  const level = offeredLevels(lesson)[levels.indexOf(levelOf(evidence, lesson)) + 1]
  if (!level) return null
  const needs = needsOf(level, evidence, lesson)
  // Mastered builds on Proficient, whose needs are met by now.
  return { level, needs: level === 'Mastered' ? needs.filter((n) => n.kind === 'challenge') : needs }
}
