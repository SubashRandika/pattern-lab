import { memo, useCallback, useState } from 'react'

export type Message = { id: number; from: string; subject: string; body: string; read: boolean }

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

type PaneProps = { message: Message | undefined; reply: string; onReply: (reply: string) => void }

function ReadingPane({ message, reply, onReply }: PaneProps) {
  if (!message) return <p>Choose a message.</p>
  return (
    <article>
      <h2>{message.subject}</h2>
      <p>{message.body}</p>
      <label>Reply <textarea value={reply} onChange={(event) => onReply(event.target.value)} /></label>
    </article>
  )
}

export function Inbox({ initial }: { initial: Message[] }) {
  const [messages, setMessages] = useState(initial)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [reply, setReply] = useState('')
  const archive = useCallback((id: number) => setMessages((current) => current.filter((m) => m.id !== id)), [])

  const select = useCallback((id: number) => {
    setSelectedId(id)
    setMessages((current) => current.map((m) => (m.id === id && !m.read ? { ...m, read: true } : m)))
  }, [])

  return (
    <div>
      <button onClick={() => setMessages(messages.map((m) => ({ ...m, read: true })))}>Mark all as read</button>
      <ul>
        {messages.map((message) => (
          <MessageRow key={message.id} message={message} selected={message.id === selectedId} onSelect={select} onArchive={archive} />
        ))}
      </ul>
      <ReadingPane message={messages.find((m) => m.id === selectedId)} reply={reply} onReply={setReply} />
    </div>
  )
}
