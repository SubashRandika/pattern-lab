import { Activity, useState } from 'react'
import { Conversation } from './conversation'
import { threads } from './desk-data'

export function SupportDesk() {
  const [closed, setClosed] = useState<number[]>([])
  const [activeId, setActiveId] = useState(1)
  const open = threads.filter((t) => !closed.includes(t.id))

  return (
    <>
      <nav aria-label="Conversations">
        {open.map((t) => (
          <span key={t.id}>
            <button aria-current={t.id === activeId} onClick={() => setActiveId(t.id)}>{t.customer}</button>
            <button aria-label={`Close the conversation with ${t.customer}`} onClick={() => setClosed([...closed, t.id])}>×</button>
          </span>
        ))}
      </nav>
      {threads.map((t) => (
        <Activity key={t.id} mode={t.id === activeId && !closed.includes(t.id) ? 'visible' : 'hidden'}>
          <Conversation thread={t} />
        </Activity>
      ))}
    </>
  )
}
