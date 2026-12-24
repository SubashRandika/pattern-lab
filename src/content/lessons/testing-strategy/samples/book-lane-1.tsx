import { useState } from 'react'

type Booking = { lane: number; price: number }

export function BookLane() {
  const [booking, setBooking] = useState<Booking>()

  async function book() {
    const response = await fetch('/api/bookings', { method: 'POST' })
    setBooking((await response.json()) as Booking)
  }

  if (!booking) return <button onClick={book}>Book a lane</button>
  return (
    <p role="status">
      Lane {booking.lane} is yours. Pay €{(booking.price / 100).toFixed(2)}
    </p>
  )
}
