import { useState } from 'react'
import { Conversation } from './conversation'
import { threads } from './desk-data'
import { Tabs } from './parts'

export function SupportDesk() {
  const [activeId, setActiveId] = useState(1)

  return (
    <>
      <Tabs threads={threads} activeId={activeId} onOpen={setActiveId} />
      {threads.map((t) => (
        <div key={t.id} hidden={t.id !== activeId}>
          <Conversation thread={t} />
        </div>
      ))}
    </>
  )
}
