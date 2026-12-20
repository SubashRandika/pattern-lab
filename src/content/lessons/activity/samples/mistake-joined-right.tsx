import { Activity, useState } from 'react'
import { send, threads } from './desk-data'

export function SupportDesk() {
  const [activeId, setActiveId] = useState<number | null>(null)
  const [greeted, setGreeted] = useState<number[]>([])

  // The customer is told once, when the agent first opens the conversation: an event, not an effect.
  function openTab(id: number) {
    if (!greeted.includes(id)) {
      send(id, 'An agent has joined the conversation.')
      setGreeted([...greeted, id])
    }
    setActiveId(id)
  }

  return (
    <>
      <nav aria-label="Conversations">
        {threads.map((t) => <button key={t.id} onClick={() => openTab(t.id)}>{t.customer}</button>)}
      </nav>
      {activeId === null && <p>Choose a conversation.</p>}
      {threads.map((t) => (
        <Activity key={t.id} mode={t.id === activeId ? 'visible' : 'hidden'}>
          <p>You are talking to {t.customer}.</p>
        </Activity>
      ))}
    </>
  )
}
