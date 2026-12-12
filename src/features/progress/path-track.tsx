'use client'
import Link from 'next/link'
import { Level } from '@/components/ui/level'
import { PatternFigure } from '@/components/ui/pattern-figure'
import type { Topic } from '@/content/schema'
import { levelOf } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'

/** A learning path's lessons, in the order to take them. */
export function PathTrack({ lessons }: { lessons: Topic[] }) {
  const { evidence, status } = useProgress()
  return (
    <ol>
      {lessons.map((t, i) => (
        <li key={t.id} className="grid items-center gap-x-8 gap-y-3 border-b border-line py-6 first:pt-0 last:border-b-0 sm:grid-cols-[9rem_minmax(0,1fr)]">
          <PatternFigure marks={t.figure} className="h-24 w-36" />
          <div>
            <h3 className="text-2xl">{i + 1}. <Link href={`/patterns/${t.slug}`} className="underline-offset-4 hover:underline">{t.title}</Link></h3>
            <p className="mt-1">{t.summary}</p>
            <p className="mt-2 flex flex-wrap gap-x-5 text-fg-2"><Level level={levelOf(evidence, t.id)} loading={status === 'loading'} />{t.minutes} minutes</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
