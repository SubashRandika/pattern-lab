type InboxProps = { messages: string[]; loading: boolean; failed: boolean }

export function Inbox({ messages, loading, failed }: InboxProps) {
  return (
    <>
      <h2>Inbox</h2>
      {messages.length === 0
        ? <p>No messages</p>
        : loading
          ? <p>Loading…</p>
          : failed
            ? <p role="alert">Could not load your messages.</p>
            : <ul>{messages.map((message) => <li key={message}>{message}</li>)}</ul>}
    </>
  )
}
