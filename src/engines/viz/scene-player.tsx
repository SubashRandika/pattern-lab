'use client'
import { useEffect, useEffectEvent, useMemo, useReducer, useState } from 'react'
import { LazyMotion, domAnimation } from 'motion/react'
import { ChevronLeft, ChevronRight, Code, Pause, Play, RotateCcw, SkipBack } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/display'
import type { CodeLine } from '@/lib/code'
import { CodePane } from './code-pane'
import { frameAt } from './frame'
import { reduce, speeds, startPlayer, stepTime } from './player'
import { SceneCanvas } from './scene-canvas'
import type { Scene } from './scene-schema'

type Props = {
  scene: Scene
  /** Source of every sample the scene mentions, by file name. */
  code: Record<string, CodeLine[]>
  showCode: boolean
  onShowCode: (show: boolean) => void
  /** Called when every step has been seen. */
  onFinish?: () => void
}

export function ScenePlayer({ scene, code, showCode, onShowCode, onFinish }: Props) {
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
      <Card className="p-4 md:p-6">
        <div role="status" className="min-h-40 sm:min-h-32">
          <p className="font-mono text-xs text-violet-text">Step {step + 1} of {scene.steps.length}</p>
          <h3 className="mt-1 text-xl font-semibold">{title}</h3>
          <p className="mt-1 max-w-2xl">{caption}</p>
          {runs && <p className="mt-2 font-mono text-xs text-fg-2">Code that ran: {runs.join(', ')}</p>}
        </div>

        <div role="group" aria-label="Playback" className="my-4 flex flex-wrap items-center gap-2 border-y border-line py-3">
          <Button variant="primary" size="sm" className="w-24" onClick={() => dispatch({ type: playing ? 'pause' : 'play' })}>
            {playing ? <Pause aria-hidden className="size-4" /> : <Play aria-hidden className="size-4" />}{playing ? 'Pause' : 'Play'}
          </Button>
          <Button size="sm" aria-label="Previous step" aria-disabled={step === 0} onClick={() => dispatch({ type: 'previous' })}><ChevronLeft aria-hidden className="size-4" /></Button>
          <Button size="sm" aria-label="Next step" aria-disabled={step === last} onClick={() => dispatch({ type: 'next' })}><ChevronRight aria-hidden className="size-4" /></Button>
          <ol aria-label="Steps" className="flex items-center">
            {scene.steps.map((s, i) => (
              <li key={s.id}>
                <button type="button" aria-label={`Step ${i + 1}: ${s.title}`} title={s.title} aria-current={i === step ? 'step' : undefined} onClick={() => dispatch({ type: 'go', step: i })} className="grid size-7 place-items-center rounded-full">
                  <span className={`rounded-full ${i === step ? 'size-3.5 border-2 border-accent bg-accent-soft' : player.seen.includes(i) ? 'size-2.5 bg-accent' : 'size-2.5 border border-control'}`} />
                </button>
              </li>
            ))}
          </ol>
          <Button size="sm" variant="ghost" onClick={() => dispatch({ type: 'replay' })}><RotateCcw aria-hidden className="size-4" />Replay</Button>
          <Button size="sm" variant="ghost" onClick={() => dispatch({ type: 'reset' })}><SkipBack aria-hidden className="size-4" />Reset</Button>
          <div role="group" aria-label="Speed" className="flex">
            {speeds.map((s) => <Button key={s} size="sm" variant="ghost" aria-pressed={s === speed} className="aria-pressed:bg-accent-soft aria-pressed:text-accent" onClick={() => dispatch({ type: 'speed', speed: s })}>{s}×</Button>)}
          </div>
        </div>

        <SceneCanvas scene={scene} frame={frame} selected={selected} onSelect={(id) => setSelected(id === selected ? null : id)} motion={{ run, seconds: 0.8 / speed }} />
        <div aria-live="polite" className="mt-4 min-h-12 text-sm text-fg-2">
          {about ? <p><strong className="font-mono text-fg">{about.label}</strong> <span>{about.about}</span></p> : <p>Select any part of the diagram to read about it.</p>}
        </div>
      </Card>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <details className="text-sm">
          <summary className="cursor-pointer py-1.5 text-fg-2">Read it as text</summary>
          <ol aria-label="All steps as text" className="mt-2 max-w-2xl list-decimal space-y-2 pl-5">
            {scene.steps.map((s) => <li key={s.id}><strong>{s.title}.</strong> {s.caption}{s.runs && ` Code that runs: ${s.runs.join(', ')}.`}</li>)}
          </ol>
        </details>
        <Button size="sm" variant="ghost" onClick={() => onShowCode(!showCode)}><Code aria-hidden className="size-4" />{showCode ? 'Hide code' : 'Show code'}</Button>
      </div>
      {showCode && file && <div className="mt-2"><CodePane title={file} code={code[file] ?? []} lines={frame.step.code?.lines ?? null} /></div>}
    </LazyMotion>
  )
}
