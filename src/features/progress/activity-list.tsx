import Link from 'next/link'
import type { Topic } from '@/content/schema'
import type { Evidence } from '@/engines/progress/evidence'
import { describeDay } from '@/lib/day'
import { findSection } from '@/lib/sections'

function describe(e: Evidence): string {
  switch (e.type) {
    case 'section-opened': return `Opened ${findSection(e.section)?.title}`
    case 'section-completed': return `Completed ${findSection(e.section)?.title}`
    case 'assessment-submitted': return `Scored ${Math.round(e.score)}% in the assessment`
    case 'challenge-run': return `Passed ${e.passed} of ${e.total} challenge checks`
    case 'challenge-started': return 'Started the challenge'
    case 'solution-revealed': return 'Viewed the challenge solution'
  }
}

export function ActivityList({ evidence, topics }: { evidence: readonly Evidence[]; topics: readonly Topic[] }) {
  const items = evidence.flatMap((e) => {
    const topic = topics.find((t) => t.id === e.lessonId)
    return topic ? [{ e, topic }] : []
  })
  if (items.length === 0) return <p className="text-fg-2">Nothing yet. Open a lesson and it will appear here.</p>
  return (
    <ul className="divide-y divide-line">
      {items.map(({ e, topic }) => (
        <li key={e.id} className="flex flex-wrap justify-between gap-x-4 py-3">
          <span>{describe(e)} <span className="text-fg-2">in <Link href={`/patterns/${topic.slug}`} className="text-fg underline underline-offset-4 hover:no-underline">{topic.title}</Link></span></span>
          <time dateTime={e.localDay} className="text-fg-2">{describeDay(e.localDay)}</time>
        </li>
      ))}
    </ul>
  )
}
