import { useRef, useState } from 'react'

export function Search() {
  const field = useRef<HTMLInputElement>(null)
  const searches = useRef(0)
  const [text, setText] = useState('')

  const clear = () => {
    searches.current = searches.current + 1
    console.log(`Search number ${searches.current} is over`)
    setText('')
    field.current?.focus()
  }

  return (
    <>
      <input ref={field} aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={clear}>Clear</button>
    </>
  )
}
