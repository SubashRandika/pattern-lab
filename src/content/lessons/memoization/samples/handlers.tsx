import { memo, useCallback, useState } from 'react'
import { allMessages, type Message } from './messages'

type RowProps = { message: Message; selected: boolean; onSelect: (id: number) => void; onArchive: (id: number) => void }

const MessageRow = memo(function MessageRow({ message, selected, onSelect, onArchive }: RowProps) {
  return (
    <li aria-current={selected}>
      <button onClick={() => onSelect(message.id)}>
        {message.from}: {message.subject}{!message.read && <strong> (new)</strong>}
      </button>
      <button aria-label={`Archive: ${message.from}, ${message.subject}`} onClick={() => onArchive(message.id)}>Archive</button>
    </li>
  )
})

export function Inbox() {
  const [messages, setMessages] = useState(allMessages)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const select = useCallback((id: number) => {
    setSelectedId(id)
    setMessages((current) => current.map((m) => (m.id === id && !m.read ? { ...m, read: true } : m)))
  }, [])
  const archive = useCallback((id: number) => {
    setMessages((current) => current.filter((m) => m.id !== id))
  }, [])
  return (
    <ul>
      {messages.map((message) => (
        <MessageRow
          key={message.id} message={message} selected={message.id === selectedId}
          onSelect={select} onArchive={archive}
        />
      ))}
    </ul>
  )
}
