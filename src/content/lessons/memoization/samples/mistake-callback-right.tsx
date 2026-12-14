import { useState } from 'react'

export function ReplyBox({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState('')
  function send() {
    onSend(text)
    setText('')
  }
  return (
    <>
      <textarea aria-label="Reply" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={send}>Send</button>
    </>
  )
}
