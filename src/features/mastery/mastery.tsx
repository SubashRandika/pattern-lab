'use client'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { Card, Note, Skeleton } from '@/components/ui/display'
import type { Topic } from '@/content/schema'
import { levelOf, levels, recentActivity } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'
import { ActivityList } from '@/features/progress/activity-list'

export function Mastery({ topics }: { topics: Topic[] }) {
  const { evidence, status } = useProgress()
  if (status === 'loading') return <div className="space-y-4"><span className="sr-only">Loading your progress</span>{topics.map((t) => <Skeleton key={t.id} className="h-36" />)}</div>
  return (
    <>
      <div className="space-y-4">
        {topics.map((t) => {
          const reached = levels.indexOf(levelOf(evidence, t.id))
          return (
            <Card key={t.id}>
              <h2 className="text-lg font-semibold"><Link href={`/patterns/${t.slug}`} className="underline-offset-4 hover:underline">{t.title}</Link></h2>
              <ol aria-label={`${t.title} levels`} className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
                {levels.map((level, i) => (
                  <li key={level} aria-current={i === reached ? 'step' : undefined}
                    className={`flex items-center gap-1.5 rounded-control border px-3 py-2 text-sm ${i === reached ? 'border-accent bg-accent-soft font-medium' : 'border-line text-fg-2'}`}>
                    {i < reached && <Check aria-label="Passed" role="img" className="size-3.5 text-success" />}{level}
                  </li>
                ))}
              </ol>
            </Card>
          )
        })}
      </div>
      <div className="mt-4"><Note label="Coming soon">Levels above Exploring open up when the lessons are written.</Note></div>
      <Card className="mt-8"><h2 className="mb-2 text-xl font-semibold">Activity</h2><ActivityList evidence={recentActivity(evidence, 20)} topics={topics} /></Card>
    </>
  )
}
