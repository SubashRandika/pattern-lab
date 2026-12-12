import type { CheckResult } from '@/lib/checks'
import { compileFile, compileProject, type CodeError } from './compile'
import { createSandbox } from './sandbox-host'

export type CheckRequest = {
  /** The learner's files, as written. */
  files: Record<string, string>
  /** The file whose exports are checked. */
  target: string
  /** Source of the checks. */
  spec: string
}
/** `broken`: the code could not be read or loaded, so nothing was checked. `stuck`: it stopped responding. */
export type CheckOutcome = { type: 'checked'; results: CheckResult[] } | { type: 'broken'; error: CodeError } | { type: 'stuck' }

/** Runs a challenge's checks in a new sandbox, away from the preview. `onDone` is not called after `cancel`. */
export function checkCode({ files, target, spec }: CheckRequest, onDone: (outcome: CheckOutcome) => void): { cancel: () => void } {
  const compiled = compileProject(files)
  if (!compiled.ok) {
    onDone({ type: 'broken', error: compiled.error })
    return { cancel: () => {} }
  }
  const checks = compileFile('checks.tsx', spec)
  if (!checks.ok) throw new Error(`The checks could not be compiled: ${checks.error.message}`)

  // Out of sight, but with a real size, because hidden frames do not lay out their content. Not `inert`,
  // because the checks click and type in it. They may take the focus, so it is given back afterwards.
  const focused = document.activeElement
  const holder = document.createElement('div')
  holder.ariaHidden = 'true'
  holder.style.cssText = 'position:fixed;left:0;top:0;width:800px;height:600px;opacity:0;pointer-events:none;z-index:-1'
  document.body.append(holder)
  const cancel = () => {
    const tookFocus = holder.contains(document.activeElement)
    sandbox.destroy()
    holder.remove()
    if (tookFocus && focused instanceof HTMLElement) focused.focus()
  }
  const finish = (outcome: CheckOutcome) => {
    cancel()
    onDone(outcome)
  }
  const sandbox = createSandbox(holder, (event) => {
    if (event.type === 'checked') finish({ type: 'checked', results: event.results })
    if (event.type === 'error') finish({ type: 'broken', error: event.error })
    if (event.type === 'stuck') finish({ type: 'stuck' })
  }, { page: '/challenge.html', title: 'Checks running', hidden: true })
  sandbox.run({ type: 'check', runId: 1, files: compiled.files, target, spec: checks.code })
  return { cancel }
}
