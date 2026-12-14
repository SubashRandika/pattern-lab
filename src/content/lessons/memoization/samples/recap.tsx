import { memo, useCallback, useState } from 'react'
import { allMessages, type Message } from './messages'

type RowProps = { message: Message; onArchive: (id: number) => void }

const MessageRow = memo(function MessageRow({ message, onArchive }: RowProps) {
  return (
    <li>
      {message.subject}
      <button aria-label={`Archive: ${message.subject}`} onClick={() => onArchive(message.id)}>Archive</button>
    </li>
  )
})

export function Inbox() {
  const [messages, setMessages] = useState(allMessages)
  const archive = useCallback((id: number) => {
    setMessages((current) => current.filter((m) => m.id !== id))
  }, [])
  return <ul>{messages.map((m) => <MessageRow key={m.id} message={m} onArchive={archive} />)}</ul>
}
