import { useState } from 'react'

export function Tickets() {
  const [count, setCount] = useState(1)

  return <button onClick={() => setCount(count + 1)}>Tickets: {count}</button>
}
