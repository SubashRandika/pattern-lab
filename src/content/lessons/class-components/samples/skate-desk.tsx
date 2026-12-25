import { useState } from 'react'
import { giveBack, hire } from './rink'
import { SkateCount } from './skate-count'

export function SkateDesk() {
  const [size, setSize] = useState(38)
  const [open, setOpen] = useState(true)
  return (
    <section>
      <button onClick={() => setSize(38)}>Size 38</button>
      <button onClick={() => setSize(42)}>Size 42</button>
      {open && <SkateCount size={size} />}
      <button onClick={() => hire(size)}>Hire a pair</button>
      <button onClick={() => giveBack(size)}>Give a pair back</button>
      <button onClick={() => setOpen(!open)}>
        {open ? 'Close the desk' : 'Open the desk'}
      </button>
    </section>
  )
}
