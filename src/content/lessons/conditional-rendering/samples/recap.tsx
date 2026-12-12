type InboxProps = { loading: boolean; messages: string[] }

export function Inbox({ loading, messages }: InboxProps) {
  if (loading) return <p>Loading…</p>
  if (messages.length === 0) return <p>No messages</p>

  return (
    <>
      <h2>{messages.length === 1 ? 'One message' : `${messages.length} messages`}</h2>
      {messages.length > 100 && <p>Time to clean up!</p>}
      <ul>{messages.map((message) => <li key={message}>{message}</li>)}</ul>
    </>
  )
}
