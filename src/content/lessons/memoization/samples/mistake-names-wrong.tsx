import { memo } from 'react'
import type { Message } from './messages'

export const MessageRow = memo(function MessageRow({ message, onArchive }: { message: Message; onArchive: (id: number) => void }) {
  return (
    <li>
      {message.from}: {message.subject}
      <button onClick={() => onArchive(message.id)}>Archive</button>
    </li>
  )
})
