import { memo, useCallback, useState } from 'react'
import { allRead, markRead, PaneWithReply, Row, without, type Message, type RowProps } from './parts'

export type { Message }

type StatusRowProps = Omit<RowProps, 'selected'> & { status: { selected: boolean } }

const MessageRow = memo(function MessageRow({ status, ...props }: StatusRowProps) {
  return <Row {...props} selected={status.selected} />
})

export function Inbox({ initial }: { initial: Message[] }) {
  const [messages, setMessages] = useState(initial)
  const [selectedId, setSelectedId] = useState<number | null>(null)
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
          <MessageRow key={message.id} message={message} status={{ selected: message.id === selectedId }} onSelect={select} onArchive={archive} />
        ))}
      </ul>
      <PaneWithReply message={messages.find((m) => m.id === selectedId)} />
    </div>
  )
}
