import { useState } from 'react'

type Status = 'loading' | 'failed' | 'ready'

const Loading = () => <p>Loading…</p>
const NoMessages = () => <p>No messages. Enjoy the quiet.</p>
const MessageList = ({ messages }: { messages: string[] }) => <ul>{messages.map((m) => <li key={m}>{m}</li>)}</ul>

export function Inbox({ status, messages }: { status: Status; messages: string[] }) {
  if (status === 'loading') return <Loading />
  if (status === 'failed') return <p role="alert">Could not load your messages.</p>
  if (messages.length === 0) return <NoMessages />
  return <MessageList messages={messages} />
}

export function App() {
  const [status, setStatus] = useState<Status>('loading')
  const [messages, setMessages] = useState<string[]>([])
  return (
    <>
      <h2>Inbox</h2>
      {messages.length > 0 && <p>{messages.length} new</p>}
      <Inbox status={status} messages={messages} />
      <button onClick={() => setStatus('loading')}>Load</button>
      <button onClick={() => setStatus('ready')}>Finish</button>
      <button onClick={() => setStatus('failed')}>Fail</button>
      <button onClick={() => setMessages([...messages, `Message ${messages.length + 1}`])}>New message</button>
    </>
  )
}
