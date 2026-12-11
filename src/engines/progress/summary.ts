import type { SectionId } from '@/lib/sections'
import type { Evidence } from './evidence'

export const levels = ['Not Started', 'Exploring', 'Learning', 'Practicing', 'Proficient', 'Mastered'] as const
export type Level = (typeof levels)[number]

/** The rules for Learning and above arrive with the mastery model in Phase 8. */
export function levelOf(evidence: readonly Evidence[], lessonId: string): Level {
  return evidence.some((e) => e.lessonId === lessonId) ? 'Exploring' : 'Not Started'
}

export function completedSections(evidence: readonly Evidence[], lessonId: string): Set<SectionId> {
  return new Set(evidence.flatMap((e) => (e.type === 'section-completed' && e.lessonId === lessonId ? [e.section] : [])))
}

/** Newest first. */
export function recentActivity(evidence: readonly Evidence[], limit: number): Evidence[] {
  return evidence.toSorted((a, b) => b.at.localeCompare(a.at)).slice(0, limit)
}
