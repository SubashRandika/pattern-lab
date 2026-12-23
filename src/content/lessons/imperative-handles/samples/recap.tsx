import { useImperativeHandle, useRef, useState, type Ref } from 'react'

export type NoteHandle = { clear: () => void }

export function NoteField({ ref }: { ref?: Ref<NoteHandle> }) {
  const [text, setText] = useState('')
  const box = useRef<HTMLTextAreaElement>(null)

  useImperativeHandle(ref, () => ({
    clear() {
      setText('')
      box.current?.focus()
    },
  }), [])

  return (
    <textarea ref={box} aria-label="Note" value={text}
      onChange={(event) => setText(event.target.value)} />
  )
}
