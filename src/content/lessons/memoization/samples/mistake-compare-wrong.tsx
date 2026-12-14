import { memo, useState } from 'react'
import { allMessages, type Message } from './messages'

type RowProps = { message: Message; selected: boolean; onSelect: (id: number) => void }

const MessageRow = memo(
  function MessageRow({ message, selected, onSelect }: RowProps) {
    return (
      <li aria-current={selected}>
        <button onClick={() => onSelect(message.id)}>
          {message.from}: {message.subject}{!message.read && <strong> (new)</strong>}
        </button>
      </li>
    )
  },
  (before, after) => before.message.id === after.message.id && before.selected === after.selected,
)

export function Inbox() {
  const [messages, setMessages] = useState(allMessages.slice(0, 5))
  const [selectedId, setSelectedId] = useState<number | null>(null)
  return (
    <>
      <button onClick={() => setMessages((current) => current.map((m) => ({ ...m, read: true })))}>Mark all as read</button>
      <ul>
        {messages.map((message) => (
          <MessageRow key={message.id} message={message} selected={message.id === selectedId} onSelect={setSelectedId} />
        ))}
      </ul>
    </>
  )
}
