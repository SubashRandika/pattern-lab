'use client'

import { useState } from 'react'

export function BookingForm() {
  const [seats, setSeats] = useState(1)

  return (
    <section>
      <p>Seats: {seats}</p>
      <button onClick={() => setSeats(seats + 1)}>One more</button>
    </section>
  )
}
