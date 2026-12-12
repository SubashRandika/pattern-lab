import { useState } from 'react'

export function Tickets({ save }: { save: (count: number) => void }) {
  const [count, setCount] = useState(1)

  const add = () => {
    setCount(count + 1)
    save(count)
  }

  return <button onClick={add}>Tickets: {count}</button>
}
