'use client'
import { useEffect, useImperativeHandle, useMemo, useRef, useState, type ReactNode, type Ref } from 'react'
import { Group, Panel, Separator } from 'react-resizable-panels'
import { CircleAlert, Info, Play, RotateCcw, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose } from '@/components/ui/overlays'
import type { Cast } from '@/lib/shapes'
import { compileProject, type CodeError } from './compile'
import { deleteDraft, loadDraft, saveDraft } from './drafts'
import { CodeEditor, type EditorHandle } from './editor'
import type { ConsoleLevel } from './protocol'
import { createSandbox, type Sandbox, type SandboxEvent } from './sandbox-host'

export type PlaygroundHandle = { goTo: (file: string, line: number) => void }

type Props = {
  /** Where the learner's draft is saved. */
  storageKey: string
  /** The original files, by name. */
  files: Record<string, string>
  entry: string
  /** The export of `entry` to show in the preview. */
  component: string
  /** The lesson's parts, shown beside the lines that define them. */
  cast?: Cast
  /** Called when the learner's own changes run without an error. */
  onEditedRun?: () => void
  /** The file to open first. Otherwise `entry`. */
  open?: string
  /** Called on every change. `first` means the code was the original until now. */
  onEdit?: (first: boolean) => void
  /** More buttons beside Run. They receive the learner's current files. */
  tools?: (files: Record<string, string> | null) => ReactNode
  /** A panel that shares its place with the console. */
  panel?: { title: string; content: ReactNode; shown: boolean; onShow: (shown: boolean) => void }
  ref?: Ref<PlaygroundHandle>
}

const noCast: Cast = {}

type Status = 'starting' | 'running' | 'ok' | 'error' | 'stuck' | 'paused'
type LogEntry = { id: number; level: ConsoleLevel; text: string; error?: CodeError }
type Saved = 'saving' | 'saved' | 'blocked'

const same = (a: Record<string, string>, b: Record<string, string>) => Object.keys(b).every((k) => a[k] === b[k])
const where = (e: CodeError) => (e.line ? `${e.file}, line ${e.line}` : e.file)
const pausedKey = (key: string) => `pl-paused:${key}`

function useWide() {
  const [wide, setWide] = useState(() => matchMedia('(min-width: 1024px)').matches)
  useEffect(() => {
    const query = matchMedia('(min-width: 1024px)')
    const change = () => setWide(query.matches)
    query.addEventListener('change', change)
    return () => query.removeEventListener('change', change)
  }, [])
  return wide
}

export function Playground({ storageKey, files: original, entry, component, cast = noCast, onEditedRun, open = entry, onEdit, tools, panel, ref }: Props) {
  const [files, setFiles] = useState<Record<string, string> | null>(null)
  const [active, setActive] = useState(open)
  const [status, setStatus] = useState<Status>('starting')
  const [compileError, setCompileError] = useState<CodeError | null>(null)
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [saved, setSaved] = useState<Saved>('saved')
  const [stuckTwice, setStuckTwice] = useState(false)
  const wide = useWide()
  const editor = useRef<EditorHandle>(null)
  const preview = useRef<HTMLDivElement>(null)
  const sandbox = useRef<Sandbox | null>(null)
  const runId = useRef(0)
  const nextLog = useRef(0)
  const latest = useRef({ files, onEditedRun })
  useEffect(() => { latest.current = { files, onEditedRun } })

  const names = Object.keys(original)
  const addLog = (entry: Omit<LogEntry, 'id'>) => setLogs((all) => [...all.slice(-199), { ...entry, id: nextLog.current++ }])

  function run(current: Record<string, string>) {
    const compiled = compileProject(current)
    if (!compiled.ok) {
      setCompileError(compiled.error)
      setStatus('error')
      return
    }
    setCompileError(null)
    setStatus('running')
    setLogs([])
    runId.current += 1
    sandbox.current?.run({ type: 'run', runId: runId.current, files: compiled.files, entry, component })
  }

  // The learner's saved draft, or the original.
  useEffect(() => {
    let ignore = false
    void loadDraft(storageKey).then((draft) => {
      if (ignore) return
      setFiles(draft ?? original)
      if (sessionStorage.getItem(pausedKey(storageKey))) setStatus('paused')
    })
    return () => { ignore = true }
  }, [storageKey, original])

  // The sandbox lives as long as the playground.
  useEffect(() => {
    let stuckCount = 0
    const handle = (event: SandboxEvent) => {
      if (event.type === 'stuck') {
        stuckCount += 1
        setStatus('stuck')
        setStuckTwice(stuckCount > 1)
        sessionStorage.setItem(pausedKey(storageKey), '1')
        if (stuckCount === 1) sandbox.current?.restart()
        return
      }
      if (event.type === 'ready') {
        if (stuckCount > 0) setStatus('paused')
        return
      }
      if (event.type === 'alive' || event.runId !== runId.current) return
      if (event.type === 'console') addLog({ level: event.level, text: event.text })
      if (event.type === 'error') {
        addLog({ level: 'error', text: event.error.message, error: event.error })
        setStatus('error')
      }
      if (event.type === 'rendered') {
        stuckCount = 0
        setStatus((now) => (now === 'running' ? 'ok' : now))
        const { files: current, onEditedRun: edited } = latest.current
        if (current && !same(current, original)) setTimeout(() => edited?.(), 0)
      }
    }
    sandbox.current = createSandbox(preview.current!, handle)
    return () => sandbox.current?.destroy()
  }, [storageKey, original])

  // Run soon after each change, unless the code got stuck last time.
  useEffect(() => {
    if (!files || sessionStorage.getItem(pausedKey(storageKey))) return
    const timer = setTimeout(() => run(files), 500)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files])

  // Save a draft shortly after each change, and straight away when leaving.
  useEffect(() => {
    if (!files) return
    if (same(files, original)) {
      void deleteDraft(storageKey)
      return
    }
    const save = () => saveDraft(storageKey, files).then((ok) => setSaved(ok ? 'saved' : 'blocked'))
    const timer = setTimeout(save, 600)
    return () => {
      clearTimeout(timer)
      void saveDraft(storageKey, files)
    }
  }, [files, storageKey, original])

  function runNow() {
    if (!files) return
    sessionStorage.removeItem(pausedKey(storageKey))
    if (status === 'stuck' || status === 'paused') sandbox.current?.restart()
    run(files)
  }
  function reset() {
    sessionStorage.removeItem(pausedKey(storageKey))
    setActive(open)
    setFiles({ ...original })
  }

  const goTo = (file: string, line: number) => {
    setActive(file)
    setTimeout(() => editor.current?.goTo(line), 0)
  }
  useImperativeHandle(ref, () => ({ goTo }))

  const runtimeError = logs.findLast((l) => l.error)?.error
  const problem = compileError ?? (status === 'error' ? runtimeError : undefined)
  const problems = useMemo(() => (problem?.file === active && problem.line ? [{ line: problem.line, message: problem.message }] : []), [problem, active])
  const isOriginal = files === null || same(files, original)
  const savedText: Record<Saved, string> = { saving: 'Saving…', saved: 'Saved in this browser', blocked: 'Not saved: this browser blocks storage' }
  const statusText: Record<Status, string> = { starting: 'Starting…', running: 'Running…', ok: 'Up to date', error: 'Error', stuck: 'Stopped', paused: 'Paused' }

  const editorPanel = (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex flex-wrap items-center justify-end bg-code-bar">
        <div role="tablist" aria-label="Files" className="mr-auto flex max-w-full overflow-x-auto">
          {names.map((name) => (
            <button key={name} type="button" role="tab" aria-selected={name === active} onClick={() => setActive(name)}
              className="whitespace-nowrap border-t-2 border-transparent px-4 py-2.5 font-mono text-[13px] text-code-number hover:text-fg aria-selected:border-square aria-selected:bg-code aria-selected:text-fg">{name}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-end gap-1 px-2 py-1">
          <p role="status" className={`px-2 text-sm ${!isOriginal && saved === 'blocked' ? 'text-warning' : 'text-fg-2'}`}>{isOriginal ? 'Original code' : savedText[saved]}</p>
          <Dialog title="Reset this code?" description="Your changes will be replaced with the original code. This cannot be undone." trigger={<Button size="sm" variant="ghost" disabled={isOriginal}><RotateCcw aria-hidden className="size-4" />Reset</Button>}>
            <div className="flex justify-end gap-2"><DialogClose asChild><Button>Keep my code</Button></DialogClose><DialogClose asChild><Button variant="danger" onClick={reset}>Reset</Button></DialogClose></div>
          </Dialog>
          <Button size="sm" variant={tools ? 'secondary' : 'primary'} onClick={runNow} title="Ctrl + Enter"><Play aria-hidden className="size-4" />Run</Button>
          {tools?.(files)}
        </div>
      </div>
      <div role="tabpanel" aria-label={active} className="min-h-0 flex-1 bg-code">
        {files ? <CodeEditor ref={editor} cast={cast} file={active} value={files[active] ?? ''} problems={problems} onRun={runNow} onChange={(value) => { onEdit?.(same(files, original)); setSaved('saving'); setFiles((all) => ({ ...all!, [active]: value })) }} /> : <p className="p-4 text-sm text-fg-2">Loading your code…</p>}
      </div>
    </div>
  )

  const previewPanel = (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2.5 text-sm">
        <span className="font-bold">Preview</span>
        <span role="status" className={`ml-auto ${status === 'error' || status === 'stuck' ? 'text-error' : 'text-fg-2'}`}>{statusText[status]}</span>
      </div>
      <div className="relative min-h-0 flex-1 bg-white">
        <div ref={preview} className="size-full" />
        {compileError && (
          <div role="alert" className="absolute inset-x-0 bottom-0 border-t-[3px] border-error bg-bg p-4 text-sm">
            <p className="font-bold text-error">Your code could not be read</p>
            <p className="mt-1 font-mono text-xs">{compileError.message}</p>
            {compileError.line && <button type="button" className="mt-1 text-sm underline underline-offset-4" onClick={() => goTo(compileError.file, compileError.line!)}>Go to {where(compileError)}</button>}
          </div>
        )}
        {(status === 'stuck' || status === 'paused') && (
          <div role="alert" className="absolute inset-0 grid place-items-center bg-bg/95 p-6 text-center text-sm">
            <div className="max-w-sm">
              <TriangleAlert aria-hidden className="mx-auto mb-2 size-6 text-warning" />
              {status === 'stuck' && stuckTwice ? (
                <><p className="font-semibold">Your code is still stuck</p><p className="mt-1 text-fg-2">Reload the page. Your code is saved, and it will not run until you press Run.</p><Button className="mt-3" size="sm" onClick={() => location.reload()}>Reload page</Button></>
              ) : status === 'stuck' ? (
                <><p className="font-semibold">Your code stopped responding</p><p className="mt-1 text-fg-2">It may contain a loop that never ends. Starting a fresh preview…</p></>
              ) : (
                <><p className="font-semibold">Running is paused</p><p className="mt-1 text-fg-2">Last time, this code stopped responding. Check it for a loop that never ends, then press Run.</p></>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const outputTab = 'border-b-2 border-transparent py-1.5 text-fg-2 hover:text-fg aria-selected:border-accent aria-selected:font-bold aria-selected:text-fg'
  const consolePanel = panel?.shown ? (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div role="tablist" aria-label="Results" className="flex items-center gap-5 px-4 text-sm">
        <button type="button" role="tab" aria-selected className={outputTab}>{panel.title}</button>
        <button type="button" role="tab" aria-selected={false} className={outputTab} onClick={() => panel.onShow(false)}>Console ({logs.length})</button>
      </div>
      <div role="tabpanel" aria-label={panel.title} tabIndex={0} className="min-h-0 flex-1 overflow-auto px-4 py-3">{panel.content}</div>
    </div>
  ) : (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-1 text-sm">
        {panel ? (
          <div role="tablist" aria-label="Results" className="flex gap-5">
            <button type="button" role="tab" aria-selected={false} className={outputTab} onClick={() => panel.onShow(true)}>{panel.title}</button>
            <button type="button" role="tab" aria-selected className={outputTab}>Console ({logs.length})</button>
          </div>
        ) : <><span className="font-bold">Console</span><span className="text-fg-2">{logs.length}</span></>}
        <Button size="sm" variant="ghost" className="ml-auto h-7" onClick={() => setLogs([])}>Clear</Button>
      </div>
      <div role="log" aria-label="Console" tabIndex={0} className="min-h-0 flex-1 overflow-auto py-1 font-mono text-xs"><ol>
        {logs.length === 0 && <li className="px-4 py-1 font-sans text-sm text-fg-2">Output from console.log appears here.</li>}
        {logs.map((log) => {
          const Icon = log.level === 'error' ? CircleAlert : log.level === 'warn' ? TriangleAlert : log.level === 'info' ? Info : null
          return (
            <li key={log.id} className={`flex gap-2 border-b border-line px-4 py-1 ${log.level === 'error' ? 'text-error' : log.level === 'warn' ? 'text-warning' : 'text-fg'}`}>
              <span className="w-3.5 shrink-0">{Icon && <Icon aria-label={log.level} role="img" className="mt-0.5 size-3.5" />}</span>
              <span className="min-w-0 whitespace-pre-wrap break-words">{log.text}</span>
              {log.error?.line && <button type="button" className="ml-auto shrink-0 underline" onClick={() => goTo(log.error!.file, log.error!.line!)}>{where(log.error)}</button>}
            </li>
          )
        })}
      </ol></div>
    </div>
  )

  const handle = (vertical: boolean) => <Separator className={`group flex items-center justify-center bg-accent outline-none data-[separator=active]:bg-square focus-visible:bg-square ${vertical ? 'h-[3px]' : 'w-[3px]'}`}><span className="sr-only">Resize</span></Separator>

  return (
    <div className={wide ? 'h-full min-h-0' : 'h-[900px]'}>
      <Group orientation={wide ? 'horizontal' : 'vertical'}>
        <Panel id="code" className="overflow-hidden" defaultSize="55" minSize="25">{editorPanel}</Panel>
        {handle(!wide)}
        <Panel id="output" className="overflow-hidden" defaultSize="45" minSize="20">
          <Group orientation="vertical">
            <Panel id="preview" className="overflow-hidden" defaultSize={panel ? '45' : '65'} minSize="15">{previewPanel}</Panel>
            {handle(true)}
            <Panel id="console" className="overflow-hidden" defaultSize={panel ? '55' : '35'} minSize="10">{consolePanel}</Panel>
          </Group>
        </Panel>
      </Group>
    </div>
  )
}
