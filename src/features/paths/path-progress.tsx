'use client'
import { Progress, Skeleton, Status } from '@/components/ui/display'
import { hasReached, levelOf } from '@/engines/progress/level'
import { useProgress } from '@/engines/progress/use-progress'
import type { LessonShape } from '@/lib/sections'

export function PathProgress({ lessons }: { lessons: LessonShape[] }) {
  const { evidence, status } = useProgress()
  if (status === 'loading') return <Skeleton className="h-9" />
  const done = lessons.filter((lesson) => hasReached(levelOf(evidence, lesson), 'Proficient')).length
  return (
    <>
      <Progress label="Lessons at Proficient" value={done} max={lessons.length} />
      <p className="mt-3 text-fg-2">{done === lessons.length ? <Status tone="success">You have completed this path</Status> : 'Reach Proficient in every lesson to complete this path.'}</p>
    </>
  )
}
