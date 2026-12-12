'use client'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Status } from '@/components/ui/display'
import { Inline } from '@/components/ui/inline'
import { Dialog, DialogClose } from '@/components/ui/overlays'
import { rules } from '@/engines/progress/rules'
import { challengeStatus } from '@/engines/progress/summary'
import { recordEvidence, useProgress } from '@/engines/progress/use-progress'
import { createSetting, useSetting } from '@/lib/local-setting'
import type { Cast } from '@/lib/shapes'

type Counts = Record<string, number>
const isCounts = (value: unknown): value is Counts => typeof value === 'object' && value !== null && Object.values(value).every((n) => Number.isInteger(n) && n >= 0)
/** How many hints are open, by lesson. */
const openHints = createSetting<Counts>('pl-hints', {}, isCounts)

const solutionId = 'solution'
const goToSolution = () => document.getElementById(solutionId)?.focus()

/** Hints one at a time, from a nudge to nearly the answer. The solution comes only after real tries. */
export function ChallengeHelp({ lessonId, hints, cast }: { lessonId: string; hints: string[]; cast: Cast }) {
  const { evidence, status } = useProgress()
  const all = useSetting(openHints)
  const open = Math.min(all[lessonId] ?? 0, hints.length)
  const { passed, passedAlone, failedTries, assisted } = challengeStatus(evidence, lessonId)
  const visible = passed || assisted
  const hintsDone = open === hints.length
  const ready = hintsDone && failedTries >= rules.triesBeforeSolution

  return (
    <div className="space-y-6">
      <section aria-labelledby="hints">
        <h4 id="hints" className="font-display text-xl font-bold">Hints</h4>
        <ol aria-live="polite" className="mt-2 list-decimal space-y-2 pl-5">{hints.slice(0, open).map((hint) => <li key={hint}><Inline text={hint} cast={cast} /></li>)}</ol>
        {!hintsDone && <Button size="sm" className="mt-3" onClick={() => openHints.set({ ...openHints.get(), [lessonId]: open + 1 })}>{open === 0 ? 'Show a hint' : 'Show the next hint'}</Button>}
        <p className="mt-2 text-fg-2">{open} of {hints.length} hints open</p>
      </section>
      {status === 'ready' && (
        <div>
          <h4 className="font-display text-xl font-bold">Solution</h4>
          {visible ? (
            <div className="mt-2 space-y-3">
              {passed && <p><Status tone="success">{passedAlone ? 'You solved this challenge' : 'You solved this challenge with help'}</Status></p>}
              {assisted && <p className="text-fg-2">To show that you can do it alone, reset the code and start again on another day.</p>}
              <Button size="sm" onClick={goToSolution}>Go to the solution</Button>
            </div>
          ) : ready ? (
            <div className="mt-2">
              <Dialog title="Show the solution?" description="You can still finish the challenge, but it will count as solved with help. To show that you can do it alone, start again from the beginning on another day."
                trigger={<Button size="sm">Show the solution</Button>}>
                <div className="flex flex-wrap justify-end gap-2">
                  <DialogClose asChild><Button>Keep trying</Button></DialogClose>
                  <DialogClose asChild><Button variant="primary" onClick={() => void recordEvidence({ type: 'solution-revealed', lessonId }).then(() => setTimeout(goToSolution, 50))}>Show the solution</Button></DialogClose>
                </div>
              </Dialog>
            </div>
          ) : (
            <p className="mt-2 text-fg-2">Opens after {rules.triesBeforeSolution} tries that do not pass and all the hints. So far: {Math.min(failedTries, rules.triesBeforeSolution)} of {rules.triesBeforeSolution} tries, {open} of {hints.length} hints.</p>
          )}
        </div>
      )}
    </div>
  )
}

/** The solution and why it works. Only on the page once the learner has solved the challenge or asked for it. */
export function Solution({ lessonId, children }: { lessonId: string; children: ReactNode }) {
  const { evidence } = useProgress()
  const { passed, assisted } = challengeStatus(evidence, lessonId)
  if (!passed && !assisted) return null
  return <section id={solutionId} tabIndex={-1} aria-label="Solution" className="scroll-mt-bar border-t-[3px] border-fg outline-none">{children}</section>
}
