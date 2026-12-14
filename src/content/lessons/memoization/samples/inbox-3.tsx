import { memo, useState } from 'react'
import { allMessages, type Message } from './messages'

type RowProps = { message: Message; selected: boolean; dates: Intl.DateTimeFormat; onSelect: (id: number) => void }

const MessageRow = memo(function MessageRow({ message, selected, dates, onSelect }: RowProps) {
  return (
    <li aria-current={selected}>
      <button onClick={() => onSelect(message.id)}>
        {message.from}: {message.subject}, {dates.format(message.sent)}
      </button>
    </li>
  )
})

export function Inbox() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const dates = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
  return (
    <ul>
      {allMessages.map((message) => (
        <MessageRow
          key={message.id} message={message} selected={message.id === selectedId}
          dates={dates} onSelect={setSelectedId}
        />
      ))}
    </ul>
  )
}
