import { useState } from 'react'

export function Tickets() {
  const [count, setCount] = useState(1)
  return (
    <p>
      <button onClick={() => setCount(count - 1)} disabled={count === 1}>−</button>
      {count}
      <button onClick={() => setCount(count + 1)}>+</button>
    </p>
  )
}
