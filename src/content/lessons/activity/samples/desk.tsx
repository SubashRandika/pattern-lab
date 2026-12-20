import { Activity, useState } from 'react'
import { Conversation } from './conversation'
import { type Thread, threads } from './desk-data'

export function SupportDesk() {
  const [open, setOpen] = useState<Thread[]>(threads)
  const [activeId, setActiveId] = useState(1)

  function close(id: number) {
    const rest = open.filter((t) => t.id !== id)
    setOpen(rest) // removed, not hidden: a closed conversation does not come back
    const first = rest[0]
    if (id === activeId && first) setActiveId(first.id)
  }

  return (
    <>
      <nav aria-label="Conversations">
        {open.map((t) => (
          <span key={t.id}>
            <button aria-current={t.id === activeId} onClick={() => setActiveId(t.id)}>{t.customer}</button>
            <button aria-label={`Close the conversation with ${t.customer}`} onClick={() => close(t.id)}>×</button>
          </span>
        ))}
      </nav>
      {open.map((t) => (
        <Activity key={t.id} mode={t.id === activeId ? 'visible' : 'hidden'}>
          <Conversation thread={t} />
        </Activity>
      ))}
      {open.length === 0 && <p>No open conversations.</p>}
    </>
  )
}
