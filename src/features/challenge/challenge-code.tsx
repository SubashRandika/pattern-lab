'use client'
import { useEffect, useRef, useState } from 'react'
import { ListChecks, LoaderCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { checkCode, type CheckOutcome } from '@/engines/playground/checker'
import { Playground, type PlaygroundHandle } from '@/engines/playground/playground'
import { challengeStatus } from '@/engines/progress/summary'
import { recordEvidence, useProgress } from '@/engines/progress/use-progress'
import { LevelNow, type LessonRef } from '@/features/progress/next-level'
import type { Cast } from '@/lib/shapes'
import { CheckReport } from './check-report'

export type ChallengeCodeProps = {
  lesson: LessonRef
  /** The starter files, by name. */
  files: Record<string, string>
  /** The file the learner changes, whose exports are checked. */
  target: string
  /** Source of the checks. */
  spec: string
  cast: Cast
}

const same = (a: Record<string, string>, b: Record<string, string>) => Object.keys(b).every((name) => a[name] === b[name])

/** The editor for a challenge. Checks run in their own sandbox, and every real try is recorded. */
export function ChallengeCode({ lesson, files: starter, target, spec, cast }: ChallengeCodeProps) {
  const lessonId = lesson.id
  const { evidence } = useProgress()
  const { assisted } = challengeStatus(evidence, lessonId)
  const [outcome, setOutcome] = useState<CheckOutcome | null>(null)
  const [checking, setChecking] = useState(false)
  /** The code has changed since the results on screen. */
  const [changed, setChanged] = useState(false)
  const [showReport, setShowReport] = useState(true)
  const playground = useRef<PlaygroundHandle>(null)
  const run = useRef<{ cancel: () => void } | null>(null)
  const lastTry = useRef<Record<string, string> | null>(null)
  useEffect(() => () => run.current?.cancel(), [])

  function check(files: Record<string, string>) {
    setChecking(true)
    setChanged(false)
    setShowReport(true)
    run.current = checkCode({ files, target, spec }, (result) => {
      run.current = null
      setChecking(false)
      setOutcome(result)
      if (result.type !== 'checked') return
      // The starter code, or the same code again, is not a new try.
      if (same(files, starter) || (lastTry.current && same(files, lastTry.current))) return
      lastTry.current = files
      void recordEvidence({ type: 'challenge-run', lessonId, passed: result.results.filter((r) => r.passed).length, total: result.results.length, assisted })
    })
  }

  return (
    <Playground ref={playground} storageKey={`${lessonId}/challenge`} files={starter} entry="app.tsx" component="App" open={target} cast={cast}
      onEdit={(first) => {
        setChanged(true)
        if (first) void recordEvidence({ type: 'challenge-started', lessonId })
      }}
      tools={(files) => (
        // Not `disabled` while checking: that would drop the keyboard focus.
        <Button size="sm" variant="primary" disabled={!files} aria-disabled={checking} aria-busy={checking} onClick={() => files && !checking && check(files)}>
          {checking ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : <ListChecks aria-hidden className="size-4" />}Check my code
        </Button>
      )}
      panel={{
        title: 'Checks', shown: showReport, onShow: setShowReport,
        content: <CheckReport outcome={outcome} checking={checking} changed={changed} assisted={assisted} level={<LevelNow lesson={lesson} />} onGoTo={(file, line) => playground.current?.goTo(file, line)} />,
      }} />
  )
}
