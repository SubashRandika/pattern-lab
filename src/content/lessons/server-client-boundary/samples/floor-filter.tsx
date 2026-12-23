'use client'

import { useState, type ReactNode } from 'react'

export type FloorItem = { id: string; floor: number; card: ReactNode }

export function FloorFilter({ items }: { items: FloorItem[] }) {
  const [floor, setFloor] = useState(1)

  return (
    <section>
      {[1, 2].map((number) => (
        <button key={number} aria-pressed={number === floor} onClick={() => setFloor(number)}>
          Floor {number}
        </button>
      ))}
      {items.map((item) => item.floor === floor && <div key={item.id}>{item.card}</div>)}
    </section>
  )
}
