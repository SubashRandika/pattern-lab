import { type FormEvent, startTransition, useOptimistic, useState } from 'react'

export type Message = { id: string; text: string; failed?: boolean }

export function Chat({ send }: { send: (message: Message) => Promise<Message> }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [shown, addShown] = useOptimistic(messages, (list, message: Message) => [...list.filter((m) => m.id !== message.id), message])
  const [text, setText] = useState('')

  function post(message: Message) {
    startTransition(async () => {
      addShown(message)
      let kept: Message
      try {
        kept = await send(message)
      } catch {
        kept = { ...message, failed: true } // what was typed stays, marked as not sent
      }
      startTransition(() => setMessages((list) => [...list.filter((m) => m.id !== message.id), kept]))
    })
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    post({ id: crypto.randomUUID(), text })
    setText('')
  }

  return (
    <>
      <ul aria-label="Messages">
        {shown.map((m) => (
          <li key={m.id}>
            {m.text}{' '}
            {m.failed ? <button onClick={() => post({ ...m, failed: false })}>Not sent. Send again</button>
              : !messages.includes(m) && 'Sending…'}
          </li>
        ))}
      </ul>
      <form onSubmit={submit}>
        <label>Message <input value={text} onChange={(e) => setText(e.target.value)} /></label>
        <button>Send</button>
      </form>
    </>
  )
}
