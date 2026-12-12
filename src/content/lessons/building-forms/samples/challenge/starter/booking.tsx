import { useState } from 'react'

type Booking = { name: string; guests: number }

/** `save` sends the booking, and throws an error if that fails. */
export function BookingForm({ save }: { save: (booking: Booking) => Promise<void> }) {
  const [name, setName] = useState('')
  const [guests, setGuests] = useState('2')

  const book = () => {
    void save({ name, guests: guests as unknown as number })
    setName('')
    setGuests('2')
  }

  return (
    <div>
      <input placeholder="Name" value={name} onChange={(event) => setName(event.target.value)} />
      <input placeholder="Guests" value={guests} onChange={(event) => setGuests(event.target.value)} />
      <button onClick={book}>Book a table</button>
    </div>
  )
}
