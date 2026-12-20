import { Activity, useState } from 'react'
import { Conversation } from './conversation'
import { threads } from './desk-data'

export function SupportDesk() {
  const [activeId, setActiveId] = useState(1)

  return (
    <>
      {threads.map((t) => (
        <button key={t.id} onClick={() => setActiveId(t.id)}>{t.customer}</button>
      ))}
      {threads.map((t) => (
        // Hidden: state and DOM kept, effects cleaned up, rendered after what is visible
        <Activity key={t.id} mode={t.id === activeId ? 'visible' : 'hidden'}>
          <Conversation thread={t} />
        </Activity>
      ))}
    </>
  )
}
