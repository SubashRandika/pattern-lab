'use client'
import Link from 'next/link'
import { Note, Region, Skeleton } from '@/components/ui/display'
import { PatternFigure } from '@/components/ui/pattern-figure'
import type { Topic } from '@/content/schema'
import { completedSections, levelOf, levels, recentActivity } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { ActivityList } from '@/features/progress/activity-list'
import { sections } from '@/lib/sections'

export function Mastery({ topics }: { topics: Topic[] }) {
  const { evidence, status } = useProgress()
  if (status === 'loading') return <div className="space-y-4"><span className="sr-only">Loading your progress</span>{topics.map((t) => <Skeleton key={t.id} className="h-36" />)}</div>
  return (
    <div className="grid items-start gap-x-16 xl:grid-cols-[minmax(0,5fr)_minmax(0,2fr)]">
      <div>
        {topics.map((t) => {
          const reached = levels.indexOf(levelOf(evidence, t.id))
          const done = completedSections(evidence, t.id)
          const next = sections.find((s) => !done.has(s.id))
          return (
            <Region key={t.id} className="grid items-center gap-x-8 gap-y-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <PatternFigure marks={t.figure} className="h-20 w-32" />
              <div>
                <h2 className="text-2xl"><Link href={`/patterns/${t.slug}`} className="underline-offset-4 hover:underline">{t.title}</Link></h2>
                <ol aria-label={`${t.title} levels`} className="my-3 grid grid-cols-3 gap-x-1 gap-y-3 md:grid-cols-6">
                  {levels.map((level, i) => (
                    <li key={level} aria-current={i === reached ? 'step' : undefined}
                      className={`border-t-10 pt-1.5 text-sm ${reached > 0 && i <= reached ? 'border-accent' : 'border-line'} ${i === reached ? 'font-extrabold' : 'text-fg-2'}`}>{level}</li>
                  ))}
                </ol>
                {next && <p className="text-fg-2">{reached === 0 ? 'Open the lesson to begin.' : `Next: finish ${next.title}.`}</p>}
              </div>
            </Region>
          )
        })}
        <Region><Note label="Coming soon">Levels above Exploring are not worked out yet. Your assessment and challenge results are already being saved for them.</Note></Region>
      </div>
      <section aria-labelledby="activity"><Region><h2 id="activity" className="mb-2 text-2xl">Activity</h2><ActivityList evidence={recentActivity(evidence, 20)} topics={topics} /></Region></section>
    </div>
  )
}
