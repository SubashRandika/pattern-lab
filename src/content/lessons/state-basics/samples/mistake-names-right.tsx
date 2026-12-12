import { useState } from 'react'

export function Tickets() {
  const [count, setCount] = useState(1)
  return (
    <p>
      <button onClick={() => setCount(count - 1)} disabled={count === 1} aria-label="One ticket less">−</button>
      <output aria-label="Tickets">{count}</output>
      <button onClick={() => setCount(count + 1)} aria-label="One more ticket">+</button>
    </p>
  )
}
