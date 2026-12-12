// The sandbox page for challenges: everything the playground's page does, plus running checks.
import type { Check } from '../src/lib/checks'
import { runChecks } from './run-checks'
import { begin, handlers, limitLoops, load, quiet, report, send } from './runtime'

const specFile = 'checks.tsx'
// One check may render several times, and React tries a broken render again. Short limits keep the page responding.
limitLoops(300)

handlers.check = async (message) => {
  begin(message.runId, message.files)
  let checks: Check[]
  try {
    const parts = load(message.files, message.target)
    const makeChecks = load({ [specFile]: message.spec }, specFile).default as (parts: unknown) => Check[]
    checks = makeChecks(parts)
  } catch (error) {
    report(error)
    return
  }
  // Checks cause errors on purpose. Their own results say what matters.
  quiet()
  ;(globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true
  send({ type: 'checked', runId: message.runId, results: await runChecks(checks) })
}
