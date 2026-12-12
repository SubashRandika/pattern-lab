'use client'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { LessonNav } from '@/components/ui/lesson-nav'
import { Popover } from '@/components/ui/popover'
import { completedSections } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { findSection, sectionsIn, type LessonShape, type SectionId } from '@/lib/sections'

type Lesson = LessonShape & { slug: string; title: string }

/** The lesson's sections in a menu, with the finished ones marked. `titled` is for pages that show the section's title themselves. */
export function SectionMenu({ lesson, current, titled = false }: { lesson: Lesson; current?: SectionId; titled?: boolean }) {
  const { evidence } = useProgress()
  const done = completedSections(evidence, lesson.id)
  const sections = sectionsIn(lesson)
  const now = findSection(current)
  const items = sections.map((s) => ({ id: s.id, title: s.title, href: `/patterns/${lesson.slug}/${s.id}`, done: done.has(s.id) }))
  return (
    <Popover label="Lesson sections" align="start" className="w-[min(22rem,calc(100vw-2rem))] p-2"
      trigger={
        <button type="button" className={`inline-flex max-w-full items-center gap-2 rounded-full font-bold hover:bg-hover ${now ? '-ml-3 px-3 py-1' : 'h-11 border-2 border-fg px-5'}`}>
          <span className="sr-only">{now ? 'Lesson sections, now at ' : 'All lesson sections'}</span>
          <span className="truncate" aria-hidden={now ? undefined : true}>{!now ? 'All sections' : titled ? `Section ${sections.indexOf(now) + 1} of ${sections.length}` : `${sections.indexOf(now) + 1}. ${now.title}`}</span>
          <ChevronDown aria-hidden className="size-4 shrink-0" />
        </button>
      }>
      <LessonNav current={current ?? null} sections={items} />
    </Popover>
  )
}

/** Where the learner is: the lesson, then the section. */
export function LessonHead({ lesson, current, titled }: { lesson: Lesson; current: SectionId; titled?: boolean }) {
  return (
    <div>
      <h1 className="font-sans text-base font-normal leading-normal text-fg-2"><Link href={`/patterns/${lesson.slug}`} className="underline-offset-4 hover:underline">{lesson.title}</Link></h1>
      <SectionMenu lesson={lesson} current={current} titled={titled} />
    </div>
  )
}
