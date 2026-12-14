import { useState } from 'react'
import type { Guest } from './guests-data'

export function GuestList({ makeId = () => crypto.randomUUID() }: { makeId?: () => string }) {
  const [guests, setGuests] = useState<Guest[]>([])
  const [name, setName] = useState('')

  const add = () => {
    setGuests([{ id: makeId(), name }, ...guests])
    setName('')
  }

  return (
    <>
      <label>Name <input value={name} onChange={(e) => setName(e.target.value)} /></label>
      <button onClick={add}>Add</button>
      <ul>{guests.map((guest) => <li key={guest.id}>{guest.name}</li>)}</ul>
    </>
  )
}
