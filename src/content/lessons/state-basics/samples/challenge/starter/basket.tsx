import { useState } from 'react'

type Snack = { name: string; count: number }

export function Basket({ start }: { start: Snack[] }) {
  const [snacks, setSnacks] = useState(start)

  const change = (name: string, by: number) => {
    const snack = snacks.find((s) => s.name === name)!
    snack.count = snack.count + by
    setSnacks(snacks)
  }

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
