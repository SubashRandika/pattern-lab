import { useState } from 'react'
import { SlowChart } from './slow-chart'

function Search() {
  const [text, setText] = useState('')
  return (
    <>
      <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
      <p>Looking for: {text}</p>
    </>
  )
}

export function Page() {
  return <><Search /><SlowChart /></>
}
