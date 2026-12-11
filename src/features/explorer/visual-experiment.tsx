'use client'
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/display'
import { recordEvidence } from '@/engines/progress/use-progress'
import type { Scene } from '@/engines/viz/scene-schema'
import type { CodeLine } from '@/lib/code'
import { createSetting, useSetting } from '@/lib/local-setting'

const codePanel = createSetting('pl-code-panel', true, (v): v is boolean => typeof v === 'boolean')

// Loaded on demand: the animation library is only needed here.
const ScenePlayer = dynamic(() => import('@/engines/viz/scene-player').then((m) => m.ScenePlayer), {
  ssr: false,
  loading: () => <div><p className="sr-only">Loading the visualization</p><Skeleton className="h-[40rem] w-full rounded-card" /></div>,
})

/** A lesson's visualization. Seeing every step completes the section. */
export function VisualExperiment({ lessonId, scene, code }: { lessonId: string; scene: Scene; code: Record<string, CodeLine[]> }) {
  const showCode = useSetting(codePanel)
  return (
    <ScenePlayer scene={scene} code={code} showCode={showCode} onShowCode={codePanel.set}
      onFinish={() => void recordEvidence({ type: 'section-completed', lessonId, section: 'visualize' })} />
  )
}
