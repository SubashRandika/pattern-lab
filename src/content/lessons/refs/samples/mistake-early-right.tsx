import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'

export function Title() {
  const [editing, setEditing] = useState(false)
  const field = useRef<HTMLInputElement>(null)
  const edit = () => {
    flushSync(() => setEditing(true))
    field.current?.focus()
  }
  return editing ? <input ref={field} aria-label="Title" /> : <button onClick={edit}>Edit the title</button>
}
