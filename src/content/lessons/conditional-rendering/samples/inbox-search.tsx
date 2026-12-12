import { useState } from 'react'

export function Inbox({ messages, loading }: { messages: string[]; loading: boolean }) {
  const [text, setText] = useState('')
  const found = messages.filter((message) => message.includes(text))

  return (
    <>
      <input aria-label="Search messages" value={text} onChange={(event) => setText(event.target.value)} />
      {loading && <p>Loading…</p>}
      {!loading && found.length === 0 && <p>Nothing found for “{text}”</p>}
      {!loading && found.length > 0 && <ul>{found.map((message) => <li key={message}>{message}</li>)}</ul>}
    </>
  )
}
