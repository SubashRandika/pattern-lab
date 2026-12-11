import { createSetting } from '@/lib/local-setting'
import { findSection, type SectionId } from '@/lib/sections'

/** Where the learner is: the latest lesson, and the place in each one. */
export type Position = { latest: string | null; sections: Record<string, SectionId> }

function isPosition(value: unknown): value is Position {
  if (typeof value !== 'object' || value === null) return false
  const { latest, sections } = value as Partial<Record<keyof Position, unknown>>
  return (latest === null || typeof latest === 'string') && typeof sections === 'object' && sections !== null
    && Object.values(sections).every((id) => typeof id === 'string' && findSection(id))
}

export const position = createSetting<Position>('pl-position', { latest: null, sections: {} }, isPosition)

export function rememberPosition(slug: string, section: SectionId) {
  const current = position.get()
  if (current.latest === slug && current.sections[slug] === section) return
  position.set({ latest: slug, sections: { ...current.sections, [slug]: section } })
}
