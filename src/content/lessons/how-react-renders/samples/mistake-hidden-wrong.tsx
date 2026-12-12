import { useState } from 'react'
import { SlowChart } from './slow-chart'

export function Page() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  return (
    <>
      <input aria-label="Search" value={text} onChange={(event) => setText(event.target.value)} />
      <button onClick={() => setOpen(!open)}>Chart</button>
      <div hidden={!open}><SlowChart /></div>
    </>
  )
}
