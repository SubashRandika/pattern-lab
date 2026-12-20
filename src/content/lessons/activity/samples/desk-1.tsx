import { useState } from 'react'
import { Conversation } from './conversation'
import { threads } from './desk-data'
import { Tabs } from './parts'

export function SupportDesk() {
  const [activeId, setActiveId] = useState(1)
  const thread = threads.find((t) => t.id === activeId)

  return (
    <>
      <Tabs threads={threads} activeId={activeId} onOpen={setActiveId} />
      {thread && <Conversation key={thread.id} thread={thread} />}
    </>
  )
}
