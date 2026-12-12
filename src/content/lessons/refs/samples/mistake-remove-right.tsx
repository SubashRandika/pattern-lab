import { useState } from 'react'

export function Notice() {
  const [hidden, setHidden] = useState(false)
  const [read, setRead] = useState(false)
  return (
    <>
      <button onClick={() => setHidden(true)}>Hide</button>
      <button onClick={() => setRead(true)}>Mark as read</button>
      <section>{!read && !hidden && <p>The shop is closed today.</p>}</section>
    </>
  )
}
