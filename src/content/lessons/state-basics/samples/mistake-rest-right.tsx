import { useState } from 'react'

type Booking = { film: string; tickets: number }

export function Summary() {
  const [booking, setBooking] = useState<Booking>({ film: 'Metropolis', tickets: 2 })

  return (
    <>
      <button onClick={() => setBooking({ ...booking, film: 'Nosferatu' })}>Change the film</button>
      <p>{booking.film}, tickets: {booking.tickets}</p>
    </>
  )
}
