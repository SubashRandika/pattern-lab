'use client'
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/display'
import { recordEvidence } from '@/engines/progress/use-progress'
import type { Cast } from '@/lib/shapes'

// Loaded on demand: the editor and compiler are only needed here.
const Playground = dynamic(() => import('@/engines/playground/playground').then((m) => m.Playground), {
  ssr: false,
  loading: () => <div className="h-full"><p className="sr-only">Loading the playground</p><Skeleton className="h-full min-h-[520px] w-full" /></div>,
})

/** A lesson's playground. Running your own change completes the section. */
export function PlaygroundSection({ lessonId, files, entry, component, cast }: { lessonId: string; files: Record<string, string>; entry: string; component: string; cast: Cast }) {
  return (
    <Playground storageKey={`${lessonId}/playground`} files={files} entry={entry} component={component} cast={cast}
      onEditedRun={() => void recordEvidence({ type: 'section-completed', lessonId, section: 'playground' })} />
  )
}
