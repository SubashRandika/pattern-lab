import { memo, useState } from 'react'
import { allRead, markRead, ReadingPane, Row, without, type Message } from './parts'

export type { Message }

const MessageRow = memo(Row)

export function Inbox({ initial }: { initial: Message[] }) {
  const [messages, setMessages] = useState(initial)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [reply, setReply] = useState('')
  return (
    <div>
      <button onClick={() => setMessages(allRead)}>Mark all as read</button>
      <ul>
        {messages.map((message) => (
          <MessageRow
            key={message.id} message={message} selected={message.id === selectedId}
            onSelect={(id) => { setSelectedId(id); setMessages(markRead(id)) }}
            onArchive={(id) => setMessages(without(id))}
          />
        ))}
      </ul>
      <ReadingPane message={messages.find((m) => m.id === selectedId)} reply={reply} onReply={setReply} />
    </div>
  )
}
