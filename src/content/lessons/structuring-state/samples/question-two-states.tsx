import { useState } from 'react'

export function ReplyBox() {
  const [to, setTo] = useState('')
  const [text, setText] = useState('')

  return (
    <>
      <button onClick={() => setTo('Ada')}>Reply to Ada</button>
      <button onClick={() => setTo('Bea')}>Reply to Bea</button>
      <input aria-label="Your reply" value={text} onChange={(event) => setText(event.target.value)} />
      <p>To {to}: {text}</p>
    </>
  )
}
