export function Inbox({ messages }: { messages: string[] }) {
  return (
    <>
      <h2>Inbox</h2>
      {messages.length && <p>{messages.length} new</p>}
      <ul>{messages.map((message) => <li key={message}>{message}</li>)}</ul>
    </>
  )
}
