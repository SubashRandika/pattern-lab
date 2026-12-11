import type { Topic } from '@/content/schema'
import type { Position } from '@/features/explorer/position'
import { findSection, type Section } from '@/lib/sections'

type NextStep = { topic: Topic; href: string } & ({ kind: 'start' } | { kind: 'continue'; section: Section })

/** The one thing to do next: pick up where the learner left off, or begin the first lesson. */
export function nextStep(topics: readonly Topic[], { latest, sections }: Position): NextStep {
  const topic = topics.find((t) => t.slug === latest)
  const section = findSection(latest && sections[latest])
  if (topic && section) return { kind: 'continue', topic, section, href: `/patterns/${topic.slug}/${section.id}` }
  const first = topics[0]
  if (!first) throw new Error('There are no lessons')
  return { kind: 'start', topic: first, href: `/patterns/${first.slug}` }
}
