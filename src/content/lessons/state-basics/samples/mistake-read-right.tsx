import { useState } from 'react'

export function Tickets({ save }: { save: (count: number) => void }) {
  const [count, setCount] = useState(1)

  const add = () => {
    const next = count + 1
    setCount(next)
    save(next)
  }

  return <button onClick={add}>Tickets: {count}</button>
}
