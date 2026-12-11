'use client'
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/display'
import { recordEvidence } from '@/engines/progress/use-progress'

// Loaded on demand: the editor and compiler are only needed here.
const Playground = dynamic(() => import('@/engines/playground/playground').then((m) => m.Playground), {
  ssr: false,
  loading: () => <div><p className="sr-only">Loading the playground</p><Skeleton className="h-[min(78vh,720px)] min-h-[520px] w-full rounded-card" /></div>,
})

/** A lesson's playground. Running your own change completes the section. */
export function PlaygroundSection({ lessonId, files, entry, component }: { lessonId: string; files: Record<string, string>; entry: string; component: string }) {
  return (
    <Playground storageKey={`${lessonId}/playground`} files={files} entry={entry} component={component}
      onEditedRun={() => void recordEvidence({ type: 'section-completed', lessonId, section: 'playground' })} />
  )
}
