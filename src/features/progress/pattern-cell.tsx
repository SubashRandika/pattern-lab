'use client'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { Pips, Status } from '@/components/ui/display'
import { Level } from '@/components/ui/level'
import { PatternFigure } from '@/components/ui/pattern-figure'
import { categoryLabels, difficultyLabels } from '@/content/labels'
import type { Topic } from '@/content/schema'
import { levelOf } from '@/engines/progress/level'
import { sectionsDone } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'

/** Holds cells with thick rules between them, however many are in the last row. */
export function Cells({ children }: { children: ReactNode }) {
  return <div className="overflow-hidden border-y-[3px] border-fg"><ul className="-mb-[3px] -mr-[3px] grid md:grid-cols-2 xl:grid-cols-3">{children}</ul></div>
}

/** One pattern: its picture, its name and how far the learner is. The whole cell opens the lesson. */
export function PatternCell({ topic, row = false, children }: { topic: Topic; row?: boolean; children?: ReactNode }) {
  const { evidence, status } = useProgress()
  const progress = (
    <div className="space-y-3">
      <Level level={levelOf(evidence, topic)} loading={status === 'loading'} />
      <Pips done={sectionsDone(evidence, topic)} total={topic.sections.length} label="sections done" />
    </div>
  )
  const facts = <p className="text-fg-2">{categoryLabels[topic.category]}. {difficultyLabels[topic.difficulty]}, {topic.minutes}&nbsp;minutes.{topic.standing === 'legacy' && <> <Status tone="warning">Legacy</Status></>}</p>
  const title = <h2 className="text-2xl"><Link href={`/patterns/${topic.slug}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{topic.title}</Link></h2>
  if (row) {
    return (
      <li className="group relative grid items-center gap-x-8 gap-y-3 border-b border-line px-5 py-5 md:grid-cols-[8rem_minmax(0,1fr)_14rem] md:px-8">
        <PatternFigure marks={topic.figure} className="h-20 w-32" />
        <div>{title}<p className="mt-1">{topic.summary}</p>{facts}{children}</div>
        {progress}
      </li>
    )
  }
  return (
    <li className="group relative flex flex-col gap-2 border-b-[3px] border-r-[3px] border-fg px-5 py-7 md:px-8">
      <PatternFigure marks={topic.figure} className="mb-4 h-44 w-full" />
      {title}
      <p>{topic.summary}</p>
      {facts}
      {children}
      <div className="mt-auto pt-4">{progress}</div>
    </li>
  )
}
