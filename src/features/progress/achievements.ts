import type { LearningPath, Topic } from '@/content/schema'
import type { Evidence } from '@/engines/progress/evidence'
import { hasReached, levelOf, type Level } from '@/engines/progress/level'
import { firstDay } from '@/engines/progress/study'
import { challengeStatus, completedSections } from '@/engines/progress/summary'
import { learningSections } from '@/lib/sections'

export type Achievement = { id: string; title: string; how: string; /** When it was earned, or null. */ day: string | null }
type Evidences = readonly Evidence[]

const patternsForExplorer = 2

/**
 * Every achievement, with the day it was earned. Conditions name a fixed number of patterns, never "all of them",
 * so that a new lesson does not take an achievement away.
 */
export function achievements(evidence: Evidences, topics: readonly Topic[], paths: readonly LearningPath[]): Achievement[] {
  const some = (holds: (e: Evidences, topic: Topic) => boolean) => (e: Evidences) => topics.some((t) => holds(e, t))
  const at = (level: Level) => (e: Evidences, t: Topic) => hasReached(levelOf(e, t), level)
  const hasLearned = (e: Evidences, t: Topic) => {
    const done = completedSections(e, t.id)
    return learningSections(t).every((s) => done.has(s.id))
  }
  const list: [id: string, title: string, how: string, earned: (e: Evidences) => boolean][] = [
    ['first-pattern', 'First pattern explored', 'Open a section of any lesson.', some(at('Exploring'))],
    ['first-experiment', 'First visual experiment', 'See every step of a visual experiment.', some((e, t) => completedSections(e, t.id).has('visualize'))],
    ['first-challenge', 'First challenge solved', 'Pass every check of a challenge on your own.', some((e, t) => challengeStatus(e, t.id).passedAlone)],
    ['composition-explorer', 'Composition explorer', `Complete every section before the assessment in ${patternsForExplorer} patterns about composition or communication.`,
      (e) => topics.filter((t) => (t.category === 'composition' || t.category === 'communication') && hasLearned(e, t)).length >= patternsForExplorer],
    ['proficient', 'Pattern proficient', 'Reach Proficient in any pattern.', some(at('Proficient'))],
    ['master', 'Pattern master', 'Reach Mastered in any pattern.', some(at('Mastered'))],
    ['state-specialist', 'State management specialist', 'Reach Mastered in a pattern about state.', some((e, t) => t.category === 'state' && at('Mastered')(e, t))],
    ['path', 'Learning path completed', 'Reach Proficient in every lesson of a learning path.',
      (e) => paths.some((path) => path.lessons.every((id) => topics.some((t) => t.id === id && at('Proficient')(e, t))))],
  ]
  return list.map(([id, title, how, earned]) => ({ id, title, how, day: firstDay(evidence, earned) }))
}
