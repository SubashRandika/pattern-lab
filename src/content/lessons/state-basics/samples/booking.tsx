import { useState } from 'react'

export function Booking() {
  const [booking, setBooking] = useState({ name: '', film: 'Metropolis', tickets: 1 })

  return (
    <>
      <label>
        Name{' '}
        <input value={booking.name} onChange={(event) => setBooking({ ...booking, name: event.target.value })} />
      </label>
      <button onClick={() => setBooking((latest) => ({ ...latest, tickets: latest.tickets + 1 }))}>One more ticket</button>
      <p>{booking.name || 'Nobody'}: {booking.tickets} for {booking.film}</p>
    </>
  )
}
