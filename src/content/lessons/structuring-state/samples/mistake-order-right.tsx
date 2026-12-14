type Message = { id: number; text: string }

export function Chat({ messages, order }: { messages: Record<number, Message>; order: number[] }) {
  return <ol>{order.map((id) => <li key={id}>{messages[id]?.text}</li>)}</ol>
}
