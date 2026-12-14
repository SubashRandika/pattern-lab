import { memo, useCallback, useState } from 'react'

/** The same as in the starter. */
export type Message = { id: number; from: string; subject: string; body: string; read: boolean }

export type RowProps = { message: Message; selected: boolean; onSelect: (id: number) => void; onArchive: (id: number) => void }

export function Row({ message, selected, onSelect, onArchive }: RowProps) {
  return (
    <li aria-current={selected}>
      <button onClick={() => onSelect(message.id)}>
        {message.from}: {message.subject}{!message.read && <strong> (new)</strong>}
      </button>
      <button aria-label={`Archive: ${message.from}, ${message.subject}`} onClick={() => onArchive(message.id)}>Archive</button>
    </li>
  )
}

export function ReadingPane({ message, reply, onReply }: { message: Message | undefined; reply: string; onReply: (reply: string) => void }) {
  if (!message) return <p>Choose a message.</p>
  return (
    <article>
      <h2>{message.subject}</h2>
      <p>{message.body}</p>
      <label>Reply <textarea value={reply} onChange={(event) => onReply(event.target.value)} /></label>
    </article>
  )
}

/** A reading pane that keeps its own reply. */
export function PaneWithReply({ message }: { message: Message | undefined }) {
  const [reply, setReply] = useState('')
  return <ReadingPane message={message} reply={reply} onReply={setReply} />
}

export const markRead = (id: number) => (current: Message[]) => current.map((m) => (m.id === id && !m.read ? { ...m, read: true } : m))
export const without = (id: number) => (current: Message[]) => current.filter((m) => m.id !== id)
export const allRead = (current: Message[]) => current.map((m) => ({ ...m, read: true }))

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
