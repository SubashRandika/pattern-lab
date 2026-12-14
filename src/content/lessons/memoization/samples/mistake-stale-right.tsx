import { memo, useCallback, useState } from 'react'
import { allMessages, type Message } from './messages'

const MessageRow = memo(function MessageRow({ message, onArchive }: { message: Message; onArchive: (id: number) => void }) {
  return (
    <li>
      {message.from}: {message.subject}
      <button aria-label={`Archive: ${message.from}, ${message.subject}`} onClick={() => onArchive(message.id)}>Archive</button>
    </li>
  )
})

export function Inbox() {
  const [messages, setMessages] = useState(allMessages.slice(0, 5))
  const archive = useCallback((id: number) => setMessages((current) => current.filter((m) => m.id !== id)), [])
  return <ul>{messages.map((message) => <MessageRow key={message.id} message={message} onArchive={archive} />)}</ul>
}
