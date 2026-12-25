import { useState } from 'react'
import type { DayProps } from '../contract'

export function Tables({ guest, onBooked }: DayProps) {
  const [people, setPeople] = useState(2)
  return (
    <section aria-label="Restaurant">
      <p>A table for {guest} and {people - 1} more</p>
      <button onClick={() => setPeople(people + 1)}>One more person</button>
      <button onClick={() => onBooked(`Dinner for ${people} at 19:30`)}>
        Book a table
      </button>
    </section>
  )
}
