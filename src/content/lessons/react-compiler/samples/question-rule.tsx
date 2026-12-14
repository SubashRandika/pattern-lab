import { useRef, useState } from 'react'

export function Search({ items }: { items: string[] }) {
  const [text, setText] = useState('')
  const last = useRef('')
  last.current = text
  const found = items.filter((item) => item.includes(text))
  return (
    <>
      <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
      <p>{found.length} found</p>
    </>
  )
}
