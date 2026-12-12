import type { Evidence, EvidenceInput } from '@/engines/progress/evidence'
import { sections } from '@/lib/sections'

let n = 0
/** One record, made on the given day. */
export const on = (localDay: string, input: EvidenceInput): Evidence =>
  ({ ...input, id: `e${n++}`, v: 1, at: new Date(Date.parse(`${localDay}T08:00:00.000Z`) + n).toISOString(), localDay })

/** Short ways to say what happened in lesson "a". */
export const opened = (day = '2026-01-01', lessonId = 'a') => on(day, { type: 'section-opened', lessonId, section: 'discover' })
export const completed = (count: number, day = '2026-01-01', lessonId = 'a') => sections.slice(0, count).map(({ id }) => on(day, { type: 'section-completed', lessonId, section: id }))
export const scored = (score: number, day = '2026-01-01', wrong: string[] = [], lessonId = 'a') => on(day, { type: 'assessment-submitted', lessonId, score, wrong })
export const ran = (passed: number, day = '2026-01-01', assisted = false, lessonId = 'a') => on(day, { type: 'challenge-run', lessonId, passed, total: 7, assisted })
export const revealed = (day = '2026-01-01', lessonId = 'a') => on(day, { type: 'solution-revealed', lessonId })
