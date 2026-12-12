import { useState } from 'react'
import { SlowChart } from './slow-chart'

export function Page() {
  const [text, setText] = useState('')
  return (
    <>
      <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
      <p>Looking for: {text}</p>
      <SlowChart year={2026} />
    </>
  )
}
