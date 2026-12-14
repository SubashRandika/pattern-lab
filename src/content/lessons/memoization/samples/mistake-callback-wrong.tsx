import { useCallback, useState, type ChangeEvent } from 'react'

export function ReplyBox({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState('')
  const change = useCallback((event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value), [])
  const send = useCallback(() => {
    onSend(text)
    setText('')
  }, [onSend, text])
  return (
    <>
      <textarea aria-label="Reply" value={text} onChange={change} />
      <button onClick={send}>Send</button>
    </>
  )
}
