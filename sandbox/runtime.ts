// Runs inside the sandboxed iframe, in an opaque origin with no network. Learner code runs here, never in the app.
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import * as ReactDOMClient from 'react-dom/client'
import * as JsxDevRuntime from 'react/jsx-dev-runtime'
import * as JsxRuntime from 'react/jsx-runtime'
import { loopGuard, type CodeError } from '../src/engines/playground/compile'
import { findLocation, formatArgs } from '../src/engines/playground/format'
import type { ConsoleLevel, RunMessage, SandboxMessage } from '../src/engines/playground/protocol'

const packages: Record<string, unknown> = {
  react: React, 'react-dom': ReactDOM, 'react-dom/client': ReactDOMClient,
  'react/jsx-runtime': JsxRuntime, 'react/jsx-dev-runtime': JsxDevRuntime,
}

let port: MessagePort | null = null
let runId = 0
let files: string[] = []
const send = (message: SandboxMessage) => port?.postMessage(message)

// --- Endless loops: every loop body calls this. One burst of work may last a second.
let burstStart = 0
;(globalThis as Record<string, unknown>)[loopGuard] = () => {
  const now = performance.now()
  if (burstStart === 0) {
    burstStart = now
    setTimeout(() => { burstStart = 0 }, 0)
  } else if (now - burstStart > 1000) {
    burstStart = 0
    throw new Error('A loop ran for more than a second, so it was stopped. Check that its condition can become false.')
  }
}

// --- Console
const original = { ...console }
for (const level of ['log', 'info', 'warn', 'error'] as ConsoleLevel[]) {
  console[level] = (...args: unknown[]) => {
    original[level](...args)
    send({ type: 'console', runId, level, text: formatArgs(args) })
  }
}
console.debug = console.log

// --- Errors
const wrapperStart = '(function (require, module, exports) {'

function report(thrown: unknown) {
  const error = thrown instanceof Error ? thrown : new Error(String(thrown))
  const where = findLocation(error.stack ?? '', files, wrapperStart.length)
  const result: CodeError = { file: where?.file ?? '', line: where?.line ?? null, column: where?.column ?? null, message: `${error.name}: ${error.message}` }
  send({ type: 'error', runId, error: result })
}
addEventListener('error', (event) => { event.preventDefault(); report(event.error ?? event.message) })
addEventListener('unhandledrejection', (event) => { event.preventDefault(); report(event.reason) })

// --- Modules: each file is wrapped and evaluated with a name, so stacks point at the learner's file.
function load(compiled: Record<string, string>, entry: string): Record<string, unknown> {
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
  runId = message.runId
  files = Object.keys(message.files)
  root?.unmount()
  document.body.innerHTML = '<div id="root"></div>'
  root = ReactDOMClient.createRoot(document.getElementById('root')!, {
    onUncaughtError: (error) => report(error),
    onCaughtError: (error) => report(error),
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
addEventListener('message', (event) => {
  if (port || event.source !== parent || !event.ports[0]) return
  port = event.ports[0]
  port.onmessage = ({ data }: MessageEvent<RunMessage>) => { if (data.type === 'run') run(data) }
  send({ type: 'ready' })
  setInterval(() => send({ type: 'alive' }), 500)
})
