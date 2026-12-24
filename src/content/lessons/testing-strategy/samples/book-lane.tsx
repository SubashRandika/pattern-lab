import { useState } from 'react'
import { sendBooking, type Booking } from './booking'
import { priceOf } from './price'

const euros = (cents: number) => `€${(cents / 100).toFixed(2)}`

export function BookLane({ hour }: { hour: number }) {
  const [players, setPlayers] = useState(2)
  const [booking, setBooking] = useState<Booking>()
  const [failed, setFailed] = useState(false)

  async function book() {
    setFailed(false)
    try {
      setBooking(await sendBooking(players))
    } catch {
      setFailed(true)
    }
  }

  if (booking) {
    return (
      <>
        <p role="status">
          Lane {booking.lane} is yours. Pay {euros(booking.price)}
        </p>
        <a href="/my-bookings">My bookings</a>
      </>
    )
  }
  return (
    <form action={book}>
      <label>
        Players{' '}
        <select value={players} onChange={(e) => setPlayers(+e.target.value)}>
          {[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <p>{euros(priceOf(players, hour))}</p>
      <button>Book a lane</button>
      {failed && <p role="alert">We could not book a lane. Call the desk.</p>}
    </form>
  )
}
