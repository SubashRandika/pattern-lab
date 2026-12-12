import { useState } from 'react'

export function Inbox({ messages, loading }: { messages: string[]; loading: boolean }) {
  const [text, setText] = useState('')
  if (loading) return <p>Loading…</p>

  return (
    <>
      <input aria-label="Search messages" value={text} onChange={(event) => setText(event.target.value)} />
      <ul>{messages.filter((m) => m.includes(text)).map((m) => <li key={m}>{m}</li>)}</ul>
    </>
  )
}
