'use client'

import { useState } from 'react'

export function SeatPicker({ seats }: { seats: string[] }) {
  const [chosen, setChosen] = useState<string | null>(null)

  return (
    <section>
      <p>{chosen ? `You chose seat ${chosen}` : 'Choose a seat'}</p>
      {seats.map((seat) => (
        <button key={seat} aria-pressed={seat === chosen} onClick={() => setChosen(seat)}>
          {seat}
        </button>
      ))}
    </section>
  )
}
