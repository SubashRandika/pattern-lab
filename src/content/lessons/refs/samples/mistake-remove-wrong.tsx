import { useRef, useState } from 'react'

export function Notice() {
  const box = useRef<HTMLParagraphElement>(null)
  const [read, setRead] = useState(false)
  return (
    <>
      <button onClick={() => box.current?.remove()}>Hide</button>
      <button onClick={() => setRead(true)}>Mark as read</button>
      <section>{!read && <p ref={box}>The shop is closed today.</p>}</section>
    </>
  )
}
