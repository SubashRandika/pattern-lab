'use client'
import { useEffect, useEffectEvent, useMemo, useReducer, useState } from 'react'
import { LazyMotion, domAnimation } from 'motion/react'
import { Code, Pause, Play, RotateCcw, SkipBack } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Inline } from '@/components/ui/inline'
import type { CodeLine } from '@/lib/code'
import type { Cast } from '@/lib/shapes'
import { CodePane } from './code-pane'
import { frameAt } from './frame'
import { reduce, speeds, startPlayer, stepTime } from './player'
import { SceneCanvas } from './scene-canvas'
import type { Scene } from './scene-schema'

type Props = {
  scene: Scene
  /** The lesson's parts, so their names in captions get their shapes. */
  cast?: Cast
  /** Source of every sample the scene mentions, by file name. */
  code: Record<string, CodeLine[]>
  showCode: boolean
  onShowCode: (show: boolean) => void
  /** Called when every step has been seen. */
  onFinish?: () => void
}

/** Three parts of a `workspace` grid: the words, the diagram and the code. */
export function ScenePlayer({ scene, cast, code, showCode, onShowCode, onFinish }: Props) {
  const [player, dispatch] = useReducer(reduce, scene.steps.length, startPlayer)
  const [selected, setSelected] = useState<string | null>(null)
  const { step, playing, speed, run, finished } = player
  const frame = useMemo(() => frameAt(scene, step), [scene, step])
  const { title, caption, runs } = frame.step
  const last = scene.steps.length - 1
  const about = scene.nodes.find((n) => n.id === selected)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => dispatch({ type: 'tick' }), stepTime(caption, speed))
    return () => clearTimeout(timer)
  }, [playing, caption, speed, run])

  const finish = useEffectEvent(() => onFinish?.())
  useEffect(() => {
    if (finished) finish()
  }, [finished])

  // Keep showing the latest code when a step has none of its own.
  const codeStep = scene.steps.slice(0, step + 1).findLast((s) => s.code)
  const file = codeStep?.code?.sample ?? Object.keys(code)[0]

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="ws-text flex flex-col gap-5 px-5 pb-5 md:px-8">
        <div role="status" className="min-h-64 xl:min-h-72">
          <p className="text-fg-2">Step {step + 1} of {scene.steps.length}</p>
          <h3 className="mb-3 mt-1 text-3xl">{title}</h3>
          <p className="text-lg leading-7"><Inline text={caption} cast={cast} /></p>
          {runs && <p className="mt-3 text-fg-2">Code that ran: {runs.join(', ')}</p>}
        </div>
        <div className="flex gap-2.5">
          <Button variant="primary" aria-disabled={step === last} onClick={() => dispatch({ type: 'next' })}>Next step</Button>
          <Button aria-disabled={step === 0} onClick={() => dispatch({ type: 'previous' })}>Previous step</Button>
        </div>
        <ol aria-label="Steps" className="flex gap-1.5">
          {scene.steps.map((s, i) => (
            <li key={s.id} className="flex-1">
              <button type="button" aria-label={`Step ${i + 1}: ${s.title}`} title={s.title} aria-current={i === step ? 'step' : undefined} onClick={() => dispatch({ type: 'go', step: i })}
                className={`block h-7 w-full border-t-[6px] ${i === step ? 'border-accent' : player.seen.includes(i) ? 'border-control' : 'border-line'}`} />
            </li>
          ))}
        </ol>
        <details>
          <summary className="text-fg-2">Read it as text</summary>
          <ol aria-label="All steps as text" className="mt-2 list-decimal space-y-2 pl-5">
            {scene.steps.map((s) => <li key={s.id}><strong>{s.title}.</strong> <Inline text={s.caption} cast={cast} />{s.runs && ` Code that runs: ${s.runs.join(', ')}.`}</li>)}
          </ol>
        </details>
      </div>

      <div className="ws-main flex min-h-0 min-w-0 flex-col bg-surface px-5 py-4 xl:px-3">
        <SceneCanvas scene={scene} frame={frame} selected={selected} onSelect={(id) => setSelected(id === selected ? null : id)} motion={{ run, seconds: 0.8 / speed }} />
        <p aria-live="polite" className="mx-auto mt-3 min-h-12 max-w-xl text-center text-fg-2">
          {about ? <><strong className="text-fg">{about.label}</strong> <span>{about.about}</span></> : 'Select any part of the diagram to read about it.'}
        </p>
        <div role="group" aria-label="Playback" className="mt-2 flex flex-wrap items-center justify-center gap-1">
          <Button size="sm" className="w-24" onClick={() => dispatch({ type: playing ? 'pause' : 'play' })}>
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}{playing ? 'Pause' : 'Play'}
          </Button>
          <Button size="sm" variant="ghost" onClick={() => dispatch({ type: 'replay' })}><RotateCcw aria-hidden className="size-4" />Replay</Button>
          <Button size="sm" variant="ghost" onClick={() => dispatch({ type: 'reset' })}><SkipBack aria-hidden className="size-4" />Reset</Button>
          <div role="group" aria-label="Speed" className="flex">
            {speeds.map((s) => <Button key={s} size="sm" variant="ghost" aria-pressed={s === speed} onClick={() => dispatch({ type: 'speed', speed: s })}>{s}×</Button>)}
          </div>
          <Button size="sm" variant="ghost" onClick={() => onShowCode(!showCode)}><Code aria-hidden className="size-4" />{showCode ? 'Hide code' : 'Show code'}</Button>
        </div>
      </div>

      {showCode && file && <div className="ws-code min-h-0 min-w-0 max-xl:h-96"><CodePane title={file} code={code[file] ?? []} lines={frame.step.code?.lines ?? null} /></div>}
    </LazyMotion>
  )
}
