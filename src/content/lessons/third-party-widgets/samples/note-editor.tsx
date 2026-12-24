import { useEffect, useEffectEvent, useRef } from 'react'
import { EditorView } from '@codemirror/view'

type Props = { value: string; onChange: (text: string) => void }

export function NoteEditor({ value, onChange }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const view = useRef<EditorView>(null)
  const onText = useEffectEvent((text: string) => {
    if (text !== value) onChange(text)
  })

  useEffect(() => {
    const listen = EditorView.updateListener.of((update) => {
      if (update.docChanged) onText(update.state.doc.toString())
    })
    const label = EditorView.contentAttributes.of({ 'aria-label': 'Note' })
    const made = new EditorView({
      parent: box.current!, extensions: [listen, label],
    })
    view.current = made
    return () => {
      made.destroy()
      view.current = null
    }
  }, [])

  useEffect(() => {
    const doc = view.current?.state.doc.toString()
    if (doc === undefined || doc === value) return
    view.current?.dispatch({
      changes: { from: 0, to: doc.length, insert: value },
    })
  }, [value])

  return <div ref={box} />
}
