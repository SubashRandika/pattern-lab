import { useState } from 'react'
import { guests as start, type Guest } from './guests-data'

export function GuestList() {
  const [guests, setGuests] = useState(start)
  return (
    <>
      <button onClick={() => setGuests(guests.slice(1))}>Remove the first</button>
      <ul>{guests.map((guest) => <Row guest={guest} />)}</ul>
    </>
  )
}

function Row({ guest }: { guest: Guest }) {
  const [note, setNote] = useState('')
  return <li key={guest.id}>{guest.name} <input aria-label={`Note for ${guest.name}`} value={note} onChange={(e) => setNote(e.target.value)} /></li>
}
