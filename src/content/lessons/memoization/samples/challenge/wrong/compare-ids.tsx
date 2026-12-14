import { memo, useCallback, useState } from 'react'
import { allRead, markRead, ReadingPane, Row, without, type Message } from './parts'

export type { Message }

const MessageRow = memo(Row, (before, after) => before.message.id === after.message.id && before.selected === after.selected)

export function Inbox({ initial }: { initial: Message[] }) {
  const [messages, setMessages] = useState(initial)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [reply, setReply] = useState('')
  const archive = useCallback((id: number) => setMessages(without(id)), [])
  const select = useCallback((id: number) => {
    setSelectedId(id)
    setMessages(markRead(id))
  }, [])
  return (
    <div>
      <button onClick={() => setMessages(allRead)}>Mark all as read</button>
      <ul>
        {messages.map((message) => (
          <MessageRow key={message.id} message={message} selected={message.id === selectedId} onSelect={select} onArchive={archive} />
        ))}
      </ul>
      <ReadingPane message={messages.find((m) => m.id === selectedId)} reply={reply} onReply={setReply} />
    </div>
  )
}
