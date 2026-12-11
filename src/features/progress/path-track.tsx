'use client'
import Link from 'next/link'
import { LevelBadge } from '@/components/ui/level-badge'
import type { Topic } from '@/content/schema'
import { levelOf } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'

/** A learning path drawn as connected nodes. A filled node has been started. */
export function PathTrack({ lessons }: { lessons: Topic[] }) {
  const { evidence, status } = useProgress()
  return (
    <ol>
      {lessons.map((t, i) => {
        const level = levelOf(evidence, t.id)
        const started = level !== 'Not Started'
        return (
          <li key={t.id} className="relative flex gap-4 pb-7 last:pb-0">
            {i < lessons.length - 1 && <span aria-hidden className="absolute bottom-0 left-4 top-8 w-px bg-control" />}
            <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-full border-2 font-mono text-xs ${started ? 'border-accent bg-accent text-on-accent' : 'border-control bg-inset text-fg-2'}`}>{i + 1}</span>
            <div className="min-w-0">
              <Link href={`/patterns/${t.slug}`} className="font-medium underline-offset-4 hover:underline">{t.title}</Link>
              <p className="text-sm text-fg-2">{t.summary}</p>
              <p className="mt-2 flex flex-wrap items-center gap-3"><LevelBadge level={level} loading={status === 'loading'} /><span className="font-mono text-xs text-fg-2">{t.minutes} min</span></p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
