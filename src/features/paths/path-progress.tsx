'use client'
import { Progress, Skeleton } from '@/components/ui/display'
import { levelOf, levels } from '@/engines/progress/summary'
import { useProgress } from '@/engines/progress/use-progress'

const proficient = levels.indexOf('Proficient')

export function PathProgress({ lessonIds }: { lessonIds: string[] }) {
  const { evidence, status } = useProgress()
  if (status === 'loading') return <Skeleton className="h-9" />
  return <Progress label="Lessons at Proficient" value={lessonIds.filter((id) => levels.indexOf(levelOf(evidence, id)) >= proficient).length} max={lessonIds.length} />
}
