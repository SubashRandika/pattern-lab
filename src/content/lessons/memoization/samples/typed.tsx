import { memo, useCallback, useState, type ComponentProps } from 'react'
import { allMessages, type Message } from './messages'

type RowProps = { message: Message; selected: boolean; onSelect: (id: number) => void }

const MessageRow = memo(function MessageRow({ message, selected, onSelect }: RowProps) {
  return (
    <li aria-current={selected}>
      <button onClick={() => onSelect(message.id)}>{message.from}: {message.subject}</button>
    </li>
  )
})

/** The same as RowProps: memo keeps the props of what it wraps. */
export type MessageRowProps = ComponentProps<typeof MessageRow>

export function Inbox() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const select = useCallback<RowProps['onSelect']>((id) => {
    setSelectedId((current) => (current === id ? null : id))
  }, [])
  return (
    <ul>
      {allMessages.map((message) => (
        <MessageRow key={message.id} message={message} selected={message.id === selectedId} onSelect={select} />
      ))}
    </ul>
  )
}
