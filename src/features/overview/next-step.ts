import type { Topic } from '@/content/schema'
import type { Evidence } from '@/engines/progress/evidence'
import { levelOf, topLevel } from '@/engines/progress/level'
import type { Position } from '@/features/explorer/position'
import { findSection, type Section } from '@/lib/sections'

type NextStep = { topic: Topic; href: string } & (
  | { kind: 'start' | 'done' }
  | { kind: 'continue'; section: Section }
  | { kind: 'next'; finished: Topic }
)

/** The learner's place. Imported records come without a saved one, so it is then read from the records. */
function placeOf(topics: readonly Topic[], saved: Position, evidence: readonly Evidence[]): { topic: Topic; section: Section } | null {
  const topic = topics.find((t) => t.slug === saved.latest)
  const section = findSection(saved.latest && saved.sections[saved.latest])
  if (topic && section && topic.sections.includes(section.id)) return { topic, section }
  const opened = evidence.filter((e) => 'section' in e).findLast((e) => e.type === 'section-opened' && topics.some((t) => t.id === e.lessonId && t.sections.includes(e.section)))
  return opened ? { topic: topics.find((t) => t.id === opened.lessonId)!, section: findSection(opened.section)! } : null
}

/** The one thing to do next: begin, pick up where the learner left off, or move on from a lesson they have finished. */
export function nextStep(topics: readonly Topic[], saved: Position, evidence: readonly Evidence[]): NextStep {
  const first = topics[0]
  if (!first) throw new Error('There are no lessons')
  const place = placeOf(topics, saved, evidence)
  if (!place) return { kind: 'start', topic: first, href: `/patterns/${first.slug}` }
  const { topic, section } = place
  const isFinished = (t: Topic) => levelOf(evidence, t) === topLevel(t)
  if (!isFinished(topic)) return { kind: 'continue', topic, section, href: `/patterns/${topic.slug}/${section.id}` }
  const next = topics.find((t) => !isFinished(t))
  if (!next) return { kind: 'done', topic, href: '/mastery' }
  const left = saved.sections[next.slug]
  return { kind: 'next', topic: next, finished: topic, href: `/patterns/${next.slug}${left && next.sections.includes(left) ? `/${left}` : ''}` }
}
