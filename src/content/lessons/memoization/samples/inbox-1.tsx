import { useState } from 'react'
import { allMessages, type Message } from './messages'

function MessageRow({ message, selected, onSelect }: { message: Message; selected: boolean; onSelect: () => void }) {
  return (
    <li aria-current={selected}>
      <button onClick={onSelect}>{message.from}: {message.subject}</button>
    </li>
  )
}

export function Inbox() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  return (
    <ul>
      {allMessages.map((message) => (
        <MessageRow
          key={message.id} message={message} selected={message.id === selectedId}
          onSelect={() => setSelectedId(message.id)}
        />
      ))}
    </ul>
  )
}
