import { useRef, useState, type ComponentProps } from 'react'

export function Search(props: ComponentProps<'input'>) {
  const own = useRef<HTMLInputElement>(null)
  const [text, setText] = useState('')

  function clear() {
    setText('')
    own.current?.focus()
  }

  return (
    <div>
      <input ref={own} {...props} aria-label="Search the words" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={clear}>Clear</button>
    </div>
  )
}
