'use client'
import Link from 'next/link'
import { useRouter, useSelectedLayoutSegment } from 'next/navigation'
import { LessonNav } from '@/components/ui/lesson-nav'
import { Select } from '@/components/ui/overlays'
import type { Topic } from '@/content/schema'
import { completedSections } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { findSection, sections } from '@/lib/sections'

export function LessonSide({ topic, related }: { topic: Topic; related: Pick<Topic, 'slug' | 'title'>[] }) {
  const router = useRouter()
  const current = findSection(useSelectedLayoutSegment())
  const { evidence } = useProgress()
  const done = completedSections(evidence, topic.id)
  const base = `/patterns/${topic.slug}`

  return (
    <>
      <div className="grid lg:hidden">
        <Select label="Lesson section" value={current?.id ?? 'intro'} onChange={(id) => router.push(id === 'intro' ? base : `${base}/${id}`)}
          options={[{ value: 'intro', label: 'About this lesson' }, ...sections.map((s, i) => ({ value: s.id, label: `${i + 1}. ${s.title}` }))]} />
      </div>
      <div className="hidden space-y-6 lg:sticky lg:top-8 lg:block lg:self-start">
        <Link href={base} aria-current={current ? undefined : 'page'} className={`mb-2 block rounded-control px-3 py-2 text-sm ${current ? 'text-fg-2 hover:bg-hover' : 'bg-accent-soft font-medium'}`}>About this lesson</Link>
        <LessonNav current={current?.id ?? null} sections={sections.map((s) => ({ id: s.id, title: s.title, href: `${base}/${s.id}`, done: done.has(s.id) }))} />
        {related.length > 0 && (
          <div className="px-3 text-sm">
            <h2 className="mb-1 font-semibold">Related patterns</h2>
            <ul className="space-y-1">{related.map((r) => <li key={r.slug}><Link href={`/patterns/${r.slug}`} className="text-accent underline underline-offset-4">{r.title}</Link></li>)}</ul>
          </div>
        )}
      </div>
    </>
  )
}
