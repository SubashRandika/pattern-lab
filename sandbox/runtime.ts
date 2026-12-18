// Runs inside the sandboxed iframe, in an opaque origin with no network. Learner code runs here, never in the app.
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import * as ReactDOMClient from 'react-dom/client'
import * as JsxDevRuntime from 'react/jsx-dev-runtime'
import * as JsxRuntime from 'react/jsx-runtime'
import { loopGuard, type CodeError } from '../src/engines/playground/compile'
import { findLocation, formatArgs } from '../src/engines/playground/format'
import type { CheckMessage, ConsoleLevel, RunMessage, SandboxMessage } from '../src/engines/playground/protocol'

const packages: Record<string, unknown> = {
  react: React, 'react-dom': ReactDOM, 'react-dom/client': ReactDOMClient,
  'react/jsx-runtime': JsxRuntime, 'react/jsx-dev-runtime': JsxDevRuntime,
}

let port: MessagePort | null = null
let runId = 0
let files: string[] = []
let silent = false
/** What else this page can do. The challenge page adds `check`. */
export const handlers: { check?: (message: CheckMessage) => Promise<void> } = {}

/** Says which run and which files the next messages and errors are about. */
export function begin(id: number, code: Record<string, string>) {
  runId = id
  files = Object.keys(code)
  silent = false
}
/** Stops passing on console output and errors. */
export const quiet = () => { silent = true }
export const send = (message: SandboxMessage) => port?.postMessage(message)

// --- Endless loops: every loop body calls this. One burst of work may last a second, or less while checking.
let burstStart = 0
let burstLimit = 1000
export const limitLoops = (milliseconds: number) => { burstLimit = milliseconds }
;(globalThis as Record<string, unknown>)[loopGuard] = () => {
  const now = performance.now()
  if (burstStart === 0) {
    burstStart = now
    setTimeout(() => { burstStart = 0 }, 0)
  } else if (now - burstStart > burstLimit) {
    burstStart = 0
    throw new Error('A loop ran for too long, so it was stopped. Check that its condition can become false.')
  }
}

// --- Console
const original = { ...console }
for (const level of ['log', 'info', 'warn', 'error'] as ConsoleLevel[]) {
  console[level] = (...args: unknown[]) => {
    original[level](...args)
    if (!silent) send({ type: 'console', runId, level, text: formatArgs(args) })
  }
}
console.debug = console.log

// --- Errors
const wrapperStart = '(function (require, module, exports) {'

export function report(thrown: unknown) {
  if (silent) return
  const error = thrown instanceof Error ? thrown : new Error(String(thrown))
  const where = findLocation(error.stack ?? '', files, wrapperStart.length)
  const result: CodeError = { file: where?.file ?? '', line: where?.line ?? null, column: where?.column ?? null, message: `${error.name}: ${error.message}` }
  send({ type: 'error', runId, error: result })
}
/** An error that a boundary caught is the code working as meant. It is said in the console, not reported as a fault (D-83). */
function caught(thrown: unknown) {
  if (silent) return
  const error = thrown instanceof Error ? thrown : new Error(String(thrown))
  send({ type: 'console', runId, level: 'info', text: `An error boundary caught ${error.name}: ${error.message}` })
}
addEventListener('error', (event) => { event.preventDefault(); report(event.error ?? event.message) })
addEventListener('unhandledrejection', (event) => { event.preventDefault(); report(event.reason) })

// A form that nobody handles. On a real page the browser would leave now, and here the policy stops it, so say what happened.
addEventListener('securitypolicyviolation', (event) => {
  if (event.effectiveDirective === 'form-action') console.warn('The browser tried to send this form and load a new page. The preview does not allow that. To handle the form yourself, call event.preventDefault() in onSubmit.')
})

// --- Modules: each file is wrapped and evaluated with a name, so stacks point at the learner's file.
export function load(compiled: Record<string, string>, entry: string): Record<string, unknown> {
  const cache = new Map<string, { exports: Record<string, unknown> }>()
  const resolve = (from: string, name: string) => {
    if (!name.startsWith('.')) return name
    const base = name.replace(/^\.\//, '')
    return [base, `${base}.tsx`, `${base}.ts`, `${base}.jsx`, `${base}.js`].find((file) => file in compiled) ?? base
  }
  function requireFrom(from: string) {
    return (name: string): unknown => {
      if (name in packages) return packages[name]
      const file = resolve(from, name)
      if (!(file in compiled)) throw new Error(name.startsWith('.') ? `There is no file called ${name}.` : `This playground can only use React. It cannot load "${name}".`)
      const cached = cache.get(file)
      if (cached) return cached.exports
      const record = { exports: {} as Record<string, unknown> }
      cache.set(file, record)
      const factory = (0, eval)(`${wrapperStart}${compiled[file]}\n})\n//# sourceURL=${file}`) as (r: unknown, m: unknown, e: unknown) => void
      factory(requireFrom(file), record, record.exports)
      return record.exports
    }
  }
  return requireFrom(entry)(`./${entry}`) as Record<string, unknown>
}

// --- Running
let root: ReactDOMClient.Root | null = null

function run(message: RunMessage) {
  begin(message.runId, message.files)
  root?.unmount()
  document.body.innerHTML = '<div id="root"></div>'
  root = ReactDOMClient.createRoot(document.getElementById('root')!, {
    onUncaughtError: (error) => report(error),
    onCaughtError: (error) => caught(error),
  })
  try {
    const exports = load(message.files, message.entry)
    const Component = exports[message.component]
    if (typeof Component !== 'function') throw new Error(`${message.entry} should export a component called ${message.component}.`)
    ReactDOM.flushSync(() => root!.render(React.createElement(Component as React.ComponentType)))
    send({ type: 'rendered', runId })
  } catch (error) {
    report(error)
  }
}

// --- Connecting: the app sends a private channel once. Nothing else can talk to this page.
// In a real sandbox the origin is "null". Anywhere else, such as in another site's plain iframe, this page would
// run code with the app's own origin, so it refuses to connect.
const isIsolated = self.origin === 'null'
addEventListener('message', (event) => {
  if (!isIsolated || port || event.source !== parent || !event.ports[0]) return
  port = event.ports[0]
  port.onmessage = ({ data }: MessageEvent<RunMessage | CheckMessage>) => {
    if (data.type === 'run') run(data)
    else void handlers.check?.(data)
  }
  send({ type: 'ready' })
  setInterval(() => send({ type: 'alive' }), 500)
})
