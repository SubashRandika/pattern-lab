import { useState } from 'react'

function Header({ title }: { title: string }) {
  return <h1>{title}</h1>
}

function Counter({ count }: { count: number }) {
  return <p>{count} letters</p>
}

export function Page() {
  const [note, setNote] = useState('')
  return (
    <>
      <Header title="Sales" />
      <textarea aria-label="Note" value={note} onChange={(event) => setNote(event.target.value)} />
      <Counter count={note.length} />
    </>
  )
}
