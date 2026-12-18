import { useState } from 'react'
import { useAutosave } from './use-autosave'
import { useNow } from './use-now'

export function Notes({ send }: { send: (text: string) => Promise<void> }) {
  const [text, setText] = useState('')
  useAutosave(text, (value) => send(value), 1000)
  const now = useNow(500)

  return (
    <>
      <textarea aria-label="Notes" value={text} onChange={(event) => setText(event.target.value)} />
      <p>It is {new Date(now).toLocaleTimeString('en-GB')}</p>
    </>
  )
}
