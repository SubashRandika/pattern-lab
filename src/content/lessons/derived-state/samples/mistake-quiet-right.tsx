import { useState } from 'react'

export function Find({ names }: { names: string[] }) {
  const [text, setText] = useState('')
  const found = names.filter((name) => name.includes(text))
  return (
    <>
      <input aria-label="Find" value={text} onChange={(event) => setText(event.target.value)} />
      <p role="status">{found.length} found</p>
      <ul>{found.map((name) => <li key={name}>{name}</li>)}</ul>
    </>
  )
}
