'use client'
import { CircleCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { completedSections } from '@/engines/progress/summary'
import { recordEvidence, useProgress } from '@/engines/progress/use-progress'
import type { SectionId } from '@/lib/sections'

export function CompleteButton({ done, onComplete }: { done: boolean; onComplete: () => void }) {
  return (
    <div className="flex min-h-10 items-center">
      <div role="status">{done && <p className="flex items-center gap-2 text-success"><CircleCheck aria-hidden className="size-5" />Section completed</p>}</div>
      {!done && <Button onClick={onComplete}><CircleCheck aria-hidden className="size-4" />I understand this</Button>}
    </div>
  )
}

/** Reading sections are complete when the learner says they understood, not when they open them. */
export function CompleteSection({ lessonId, section }: { lessonId: string; section: SectionId }) {
  const { evidence, status } = useProgress()
  if (status === 'loading') return <div className="min-h-10" />
  return <CompleteButton done={completedSections(evidence, lessonId).has(section)} onComplete={() => void recordEvidence({ type: 'section-completed', lessonId, section })} />
}
