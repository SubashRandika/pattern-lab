import { useState } from 'react'

type Message = { id: number; text: string }

/** A chat that loads older messages above the ones already shown. */
export function Chat({ recent, older }: { recent: Message[]; older: Message[] }) {
  const [messages, setMessages] = useState(recent)
  return (
    <>
      <button onClick={() => setMessages([...older, ...messages])}>Load older messages</button>
      {messages.map((message) => <MessageRow key={message.id} message={message} />)}
    </>
  )
}

function MessageRow({ message }: { message: Message }) {
  const [open, setOpen] = useState(false)
  return (
    <article>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{message.text}</button>
      {open && <p>Details of “{message.text}”</p>}
    </article>
  )
}
