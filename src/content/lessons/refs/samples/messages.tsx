import { useRef, useState } from 'react'

export function Messages() {
  const [messages, setMessages] = useState(['Hello', 'How are you?', 'See you soon'])
  const items = useRef(new Map<string, HTMLLIElement>())

  const keep = (text: string) => (element: HTMLLIElement) => {
    items.current.set(text, element)
    return () => { items.current.delete(text) }
  }

  return (
    <>
      <button onClick={() => items.current.get(messages[0]!)?.scrollIntoView()}>To the first message</button>
      <button onClick={() => setMessages(messages.slice(0, -1))}>Delete the last one</button>
      <ul>{messages.map((text) => <li key={text} ref={keep(text)}>{text}</li>)}</ul>
    </>
  )
}
