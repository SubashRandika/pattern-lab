import { memo, useState } from 'react'
import { allMessages } from './messages'

type Row = { id: number; title: string; selected: boolean }

const MessageRow = memo(function MessageRow({ row, onSelect }: { row: Row; onSelect: (id: number) => void }) {
  return (
    <li aria-current={row.selected}>
      <button onClick={() => onSelect(row.id)}>{row.title}</button>
    </li>
  )
})

export function Inbox() {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  return (
    <ul>
      {allMessages.map((message) => (
        <MessageRow
          key={message.id} onSelect={setSelectedId}
          row={{ id: message.id, title: `${message.from}: ${message.subject}`, selected: message.id === selectedId }}
        />
      ))}
    </ul>
  )
}
