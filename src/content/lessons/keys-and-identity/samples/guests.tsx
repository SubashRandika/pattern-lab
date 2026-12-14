import { useState } from 'react'
import { guests as start, type Guest } from './guests-data'

export function GuestList() {
  const [guests, setGuests] = useState(start)
  const remove = (id: string) => setGuests(guests.filter((guest) => guest.id !== id))
  const reverse = () => setGuests([...guests].reverse())

  return (
    <>
      <button onClick={reverse}>Reverse the order</button>
      <ul>{guests.map((guest) => <Row key={guest.id} guest={guest} onRemove={() => remove(guest.id)} />)}</ul>
    </>
  )
}

function Row({ guest, onRemove }: { guest: Guest; onRemove: () => void }) {
  const [note, setNote] = useState('')
  return (
    <li>
      {guest.name} <input aria-label={`Note for ${guest.name}`} value={note} onChange={(e) => setNote(e.target.value)} />
      <button onClick={onRemove}>Remove {guest.name}</button>
    </li>
  )
}
