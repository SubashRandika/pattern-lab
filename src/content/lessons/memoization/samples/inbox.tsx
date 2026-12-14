import { memo, useCallback, useMemo, useState } from 'react'
import { allMessages, type Message } from './messages'

type RowProps = {
  message: Message
  selected: boolean
  dates: Intl.DateTimeFormat
  onSelect: (id: number) => void
  onArchive: (id: number) => void
}

const MessageRow = memo(function MessageRow({ message, selected, dates, onSelect, onArchive }: RowProps) {
  return (
    <li aria-current={selected}>
      <button onClick={() => onSelect(message.id)}>
        {message.from}: {message.subject}, {dates.format(message.sent)}
        {!message.read && <strong> (new)</strong>}
      </button>
      <button aria-label={`Archive: ${message.from}, ${message.subject}`} onClick={() => onArchive(message.id)}>Archive</button>
    </li>
  )
})

function ReadingPane({ message }: { message: Message | undefined }) {
  if (!message) return <p>Choose a message.</p>
  return <article><h2>{message.subject}</h2><p>{message.body}</p></article>
}

export function Inbox({ initial, locale }: { initial: Message[]; locale: string }) {
  const [messages, setMessages] = useState(initial)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const dates = useMemo(() => new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }), [locale])
  const select = useCallback((id: number) => {
    setSelectedId(id)
    setMessages((current) => current.map((m) => (m.id === id && !m.read ? { ...m, read: true } : m)))
  }, [])
  const archive = useCallback((id: number) => setMessages((current) => current.filter((m) => m.id !== id)), [])
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      <ul>
        {messages.map((message) => (
          <MessageRow
            key={message.id} message={message} selected={message.id === selectedId}
            dates={dates} onSelect={select} onArchive={archive}
          />
        ))}
      </ul>
      <ReadingPane message={messages.find((m) => m.id === selectedId)} />
    </div>
  )
}

export function App() {
  return <Inbox initial={allMessages} locale="en-GB" />
}
