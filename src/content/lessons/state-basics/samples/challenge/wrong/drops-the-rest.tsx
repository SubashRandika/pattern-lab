import { useState } from 'react'

type Snack = { name: string; count: number }

export function Basket({ start }: { start: Snack[] }) {
  const [snacks, setSnacks] = useState(start)

  const change = (name: string, by: number) =>
    setSnacks((latest) => latest.filter((snack) => snack.name === name).map((snack) => ({ ...snack, count: Math.max(0, snack.count + by) })))

  return (
    <ul>
      {snacks.map(({ name, count }) => (
        <li key={name}>
          <span>{name}: {count}</span>
          <button onClick={() => change(name, 1)}>One more {name}</button>
          <button onClick={() => { change(name, 1); change(name, 1) }}>Two more {name}</button>
          <button onClick={() => change(name, -1)}>One less {name}</button>
        </li>
      ))}
    </ul>
  )
}
