import { useEffect, useState } from 'react'
import { connect, type Thread } from './desk-data'

export function Conversation({ thread }: { thread: Thread }) {
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    const close = connect(thread.id, setTyping) // a live connection while the conversation is shown
    return () => {
      close()
      setTyping(false)
    }
  }, [thread.id])

  return (
    <section aria-label={`Conversation with ${thread.customer}`}>
      <h2>{thread.subject}</h2>
      <ul>{thread.messages.map((m, i) => <li key={i}>{m.from === 'customer' ? thread.customer : 'You'}: {m.text}</li>)}</ul>
      <p role="status">{typing ? `${thread.customer} is typing…` : ''}</p>
      <textarea aria-label="Reply" value={draft} onChange={(e) => setDraft(e.target.value)} />
    </section>
  )
}
