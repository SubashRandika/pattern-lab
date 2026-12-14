import { useState } from 'react'
import { guests, type Guest } from './guests-data'

export function GuestList() {
  return <ul>{guests.map((guest, index) => <Row key={index} guest={guest} />)}</ul>
}

function Row({ guest }: { guest: Guest }) {
  const [note, setNote] = useState('')
  return (
    <li>
      {guest.name} <input aria-label={`Note for ${guest.name}`} value={note} onChange={(e) => setNote(e.target.value)} />
    </li>
  )
}
