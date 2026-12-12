import { useState } from 'react'

const Help = () => <p>Type a part of a name.</p>

function Search() {
  const [text, setText] = useState('')
  return <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
}

// Typing runs Search. Page and Help are not involved, because the state is not theirs.
export function Page() {
  return <><Search /><Help /></>
}
