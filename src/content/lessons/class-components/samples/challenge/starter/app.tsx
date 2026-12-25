import { useState } from 'react'
import { Ticket, type Rink } from './ticket'

const pairs = new Map([[38, 5], [42, 2]])

/** A rink without a server. Each reservation takes two seconds, so that you can change the size meanwhile. */
const rink: Rink = {
  watch(size, tell) {
    tell(pairs.get(size)!)
    console.log(`Watching size ${size}`)
    return () => console.log(`No longer watching size ${size}`)
  },
  reserve: () => new Promise((done) => setTimeout(done, 2000)),
}

export function App() {
  const [size, setSize] = useState(38)
  const [open, setOpen] = useState(true)
  return (
    <>
      <button onClick={() => setSize(38)}>Size 38</button>
      <button onClick={() => setSize(42)}>Size 42</button>
      <button onClick={() => setOpen(!open)}>{open ? 'Close the ticket' : 'Open the ticket'}</button>
      <h2>Size {size}</h2>
      {open && <Ticket rink={rink} size={size} />}
    </>
  )
}
