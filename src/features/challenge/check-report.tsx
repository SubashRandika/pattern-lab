import type { ReactNode } from 'react'
import { CircleAlert, CircleCheck } from 'lucide-react'
import { Status } from '@/components/ui/display'
import type { CheckOutcome } from '@/engines/playground/checker'
import type { CheckResult } from '@/lib/checks'

type Props = {
  outcome: CheckOutcome | null
  checking: boolean
  /** The code has changed since these results. */
  changed: boolean
  assisted: boolean
  /** The learner's level, shown once every check passes. */
  level: ReactNode
  onGoTo: (file: string, line: number) => void
}

function ResultItem({ result }: { result: CheckResult }) {
  return (
    <li className="flex gap-3 border-b border-line py-2.5">
      {result.passed ? <CircleCheck aria-label="Passes:" role="img" className="mt-1 size-4 shrink-0 text-success" /> : <CircleAlert aria-label="Does not pass yet:" role="img" className="mt-1 size-4 shrink-0 text-error" />}
      <div className="min-w-0">
        <p className={result.passed ? 'text-fg-2' : 'font-bold'}>{result.name}</p>
        {!result.passed && <p className="break-words">{result.thrown ? `Your code threw an error: ${result.message}` : result.message}</p>}
      </div>
    </li>
  )
}

/** What the last check run found, in words. */
export function CheckReport({ outcome, checking, changed, assisted, level, onGoTo }: Props) {
  if (checking) return <p role="status" className="text-fg-2">Using your components the way a visitor would…</p>
  if (!outcome) return <p className="text-fg-2">When you are ready, press “Check my code”. The checks use your components and tell you what works.</p>

  if (outcome.type === 'stuck') return <div role="alert"><p><Status tone="error">Your code stopped responding</Status></p><p className="mt-1">It may contain a loop that never ends, or update its state on every render. This does not count as a try.</p></div>
  if (outcome.type === 'broken') {
    const { file, line, message } = outcome.error
    return (
      <div role="alert">
        <p><Status tone="error">Your code could not be checked</Status></p>
        <p className="mt-1 break-words font-mono text-xs">{message}</p>
        {line && <button type="button" className="mt-2 underline underline-offset-4" onClick={() => onGoTo(file, line)}>Go to {file}, line {line}</button>}
        <p className="mt-2 text-fg-2">This does not count as a try.</p>
      </div>
    )
  }

  const { results } = outcome
  const passed = results.filter((r) => r.passed).length
  const all = passed === results.length
  return (
    <>
      <div role="status">
        <p>{all ? <Status tone="success">All {results.length} checks pass</Status> : <Status tone="warning">{passed} of {results.length} checks pass</Status>}{changed && <span className="text-fg-2"> before your latest changes</span>}</p>
        {all && <p className="mt-1">{assisted ? 'Well done. You had seen the solution, so start again from the beginning on another day to show that you can do it alone.' : 'Well done. You built it yourself. Our solution is below, so you can compare.'}</p>}
      </div>
      {all && <div className="mt-3">{level}</div>}
      {/* What still fails comes first. */}
      <ul aria-label="Results of each check" className="mt-3 border-t border-line">{results.toSorted((a, b) => Number(a.passed) - Number(b.passed)).map((r) => <ResultItem key={r.name} result={r} />)}</ul>
    </>
  )
}
