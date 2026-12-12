'use client'
import { Progress, Skeleton, Status } from '@/components/ui/display'
import { hasReached, levelOf } from '@/engines/progress/level'
import { useProgress } from '@/engines/progress/use-progress'

export function PathProgress({ lessonIds }: { lessonIds: string[] }) {
  const { evidence, status } = useProgress()
  if (status === 'loading') return <Skeleton className="h-9" />
  const done = lessonIds.filter((id) => hasReached(levelOf(evidence, id), 'Proficient')).length
  return (
    <>
      <Progress label="Lessons at Proficient" value={done} max={lessonIds.length} />
      <p className="mt-3 text-fg-2">{done === lessonIds.length ? <Status tone="success">You have completed this path</Status> : 'Reach Proficient in every lesson to complete this path.'}</p>
    </>
  )
}
