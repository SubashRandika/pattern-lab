type Message = { id: number; text: string }

export function Chat({ messages }: { messages: Record<number, Message> }) {
  return <ol>{Object.values(messages).map((m) => <li key={m.id}>{m.text}</li>)}</ol>
}
