'use client'
import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from '@codemirror/autocomplete'
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands'
import { javascript } from '@codemirror/lang-javascript'
import { HighlightStyle, bracketMatching, foldGutter, foldKeymap, indentOnInput, syntaxHighlighting } from '@codemirror/language'
import { setDiagnostics } from '@codemirror/lint'
import { EditorState, type Extension } from '@codemirror/state'
import { EditorView, drawSelection, dropCursor, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers } from '@codemirror/view'
import { tags as t } from '@lezer/highlight'
import type { Cast } from '@/lib/shapes'
import { indentGuides, shapeGutter } from './decorations'

export type EditorHandle = { goTo: (line: number) => void }
export type Problem = { line: number; message: string }

const token = (name: string) => `var(--code-token-${name})`
const highlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.moduleKeyword, t.operatorKeyword, t.definitionKeyword], color: token('keyword') },
  { tag: [t.string, t.special(t.string), t.regexp], color: token('string') },
  { tag: [t.function(t.variableName), t.function(t.propertyName), t.tagName, t.attributeName], color: token('function') },
  { tag: [t.typeName, t.className, t.number, t.bool, t.null, t.atom], color: token('constant') },
  { tag: [t.comment, t.lineComment, t.blockComment], color: token('comment'), fontStyle: 'italic' },
  { tag: [t.punctuation, t.bracket, t.angleBracket], color: token('punctuation') },
])

const theme = EditorView.theme({
  '&': { height: '100%', fontSize: '13px', backgroundColor: 'var(--code-bg)', color: 'var(--code-foreground)' },
  '.cm-scroller': { fontFamily: 'var(--font-mono)', lineHeight: '22px', fontVariantLigatures: 'none' },
  '.cm-content': { caretColor: 'var(--accent)' },
  '&.cm-focused': { outline: 'none' },
  '&.cm-focused .cm-cursor': { borderLeftColor: 'var(--accent)' },
  '.cm-gutters': { backgroundColor: 'var(--code-bg)', color: 'var(--code-number)', border: 'none' },
  '.cm-shapes .cm-gutterElement': { width: '18px', display: 'grid', placeItems: 'center' },
  '.cm-activeLine, .cm-activeLineGutter': { backgroundColor: 'var(--hover)' },
  '.cm-activeLineGutter': { color: 'var(--text)' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground, .cm-content ::selection': { backgroundColor: 'var(--code-mark) !important' },
  '.cm-tooltip': { backgroundColor: 'var(--bg)', border: '2px solid var(--text)', color: 'var(--text)' },
  '.cm-tooltip-autocomplete ul li[aria-selected]': { backgroundColor: 'var(--hover)', color: 'var(--text)' },
  '.cm-diagnostic-error': { borderLeftColor: 'var(--error)' },
  '.cm-lintRange-error': { backgroundImage: 'none', textDecoration: 'underline wavy var(--error)' },
})

/** CodeMirror's usual setup without its search panel, which would add 10 KB. The browser's own search finds text in short files. */
const setup: Extension[] = [
  lineNumbers(), highlightActiveLineGutter(), highlightActiveLine(), foldGutter(), drawSelection(), dropCursor(),
  history(), indentOnInput(), bracketMatching(), closeBrackets(), autocompletion(),
  keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...foldKeymap, ...completionKeymap]),
]

type Props = {
  file: string
  value: string
  cast: Cast
  onChange: (value: string) => void
  onRun: () => void
  problems: Problem[]
  ref?: Ref<EditorHandle>
}

/** CodeMirror with the app's colours. Each file keeps its own undo history. */
export function CodeEditor({ file, value, cast, onChange, onRun, problems, ref }: Props) {
  const host = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView | null>(null)
  const states = useRef(new Map<string, EditorState>())
  const shownFile = useRef(file)
  const latest = useRef({ onChange, onRun })
  useEffect(() => { latest.current = { onChange, onRun } })

  useImperativeHandle(ref, () => ({
    goTo(line) {
      const editor = view.current
      if (!editor) return
      const target = editor.state.doc.line(Math.min(Math.max(line, 1), editor.state.doc.lines))
      editor.dispatch({ selection: { anchor: target.from }, scrollIntoView: true })
      editor.focus()
    },
  }))

  const extensions = (name: string): Extension[] => [
    setup,
    shapeGutter(cast),
    indentGuides,
    javascript({ jsx: true, typescript: /\.tsx?$/.test(name) }),
    syntaxHighlighting(highlight),
    theme,
    keymap.of([{ key: 'Mod-Enter', run: () => { latest.current.onRun(); return true } }]),
    EditorView.contentAttributes.of({ 'aria-label': `Code editor: ${name}` }),
    EditorView.updateListener.of((update) => { if (update.docChanged) latest.current.onChange(update.state.doc.toString()) }),
  ]
  const stateFor = (name: string, doc: string) => {
    const saved = states.current.get(name)
    return saved && saved.doc.toString() === doc ? saved : EditorState.create({ doc, extensions: extensions(name) })
  }

  useEffect(() => {
    const editor = new EditorView({ parent: host.current!, state: stateFor(file, value) })
    view.current = editor
    return () => {
      editor.destroy()
      view.current = null
    }
    // The editor is created once. Later changes are applied below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Switching files, or a reset from outside, brings in a different document.
  useEffect(() => {
    const editor = view.current
    if (!editor) return
    if (shownFile.current !== file) {
      states.current.set(shownFile.current, editor.state)
      editor.setState(stateFor(file, value))
      shownFile.current = file
    } else if (editor.state.doc.toString() !== value) {
      editor.dispatch({ changes: { from: 0, to: editor.state.doc.length, insert: value } })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file, value])

  useEffect(() => {
    const editor = view.current
    if (!editor) return
    const { doc } = editor.state
    editor.dispatch(setDiagnostics(editor.state, problems.filter((p) => p.line <= doc.lines).map((p) => {
      const line = doc.line(p.line)
      return { from: line.from, to: Math.max(line.to, line.from), severity: 'error', message: p.message }
    })))
  }, [problems, file])

  return <div ref={host} className="h-full min-h-0 overflow-hidden" />
}
