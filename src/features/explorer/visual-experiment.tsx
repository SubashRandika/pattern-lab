'use client'
import { createContext, use } from 'react'
import dynamic from 'next/dynamic'
import { Skeleton } from '@/components/ui/display'
import { recordEvidence } from '@/engines/progress/use-progress'
import type { Scene } from '@/engines/viz/scene-schema'
import { StepWords, wordsSpace } from '@/engines/viz/step-words'
import type { CodeLine } from '@/lib/code'
import { createSetting, useSetting } from '@/lib/local-setting'
import type { Cast } from '@/lib/shapes'

const codePanel = createSetting('pl-code-panel', true, (v): v is boolean => typeof v === 'boolean')

type Loading = { scene: Scene; cast: Cast; showCode: boolean }
const LoadingContext = createContext<Loading | null>(null)

/** The first step in words, with the diagram's and the code's places held, until the player arrives. */
function FirstStep() {
  const { scene, cast, showCode } = use(LoadingContext)!
  return (
    <>
      <div className="ws-text flex flex-col gap-5 px-5 pb-5 md:px-8">
        <div className={wordsSpace}><StepWords scene={scene} step={0} cast={cast} /></div>
        <div className="h-11" />
      </div>
      <div className="ws-main min-h-[30rem] bg-surface p-5"><p className="sr-only">Loading the visualization</p><Skeleton className="h-full min-h-[28rem] w-full" /></div>
      {showCode && <div className="ws-code min-h-0 bg-code max-xl:h-96" />}
    </>
  )
}

// Loaded on demand: the animation library is only needed here.
const ScenePlayer = dynamic(() => import('@/engines/viz/scene-player').then((m) => m.ScenePlayer), { ssr: false, loading: FirstStep })

/** A lesson's visualization. Seeing every step completes the section. */
export function VisualExperiment({ lessonId, scene, cast, code }: { lessonId: string; scene: Scene; cast: Cast; code: Record<string, CodeLine[]> }) {
  const showCode = useSetting(codePanel)
  return (
    <LoadingContext value={{ scene, cast, showCode }}>
      <ScenePlayer scene={scene} cast={cast} code={code} showCode={showCode} onShowCode={codePanel.set}
        onFinish={() => void recordEvidence({ type: 'section-completed', lessonId, section: 'visualize' })} />
    </LoadingContext>
  )
}
