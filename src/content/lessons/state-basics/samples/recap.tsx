import { useState } from 'react'

export function Tickets() {
  const [count, setCount] = useState(1)
  const [snacks, setSnacks] = useState(['Popcorn'])

  return (
    <>
      <button onClick={() => setCount((latest) => latest + 1)}>Tickets: {count}</button>
      <button onClick={() => setSnacks([...snacks, 'Water'])}>Snacks: {snacks.join(', ')}</button>
    </>
  )
}
