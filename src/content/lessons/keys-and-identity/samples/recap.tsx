import { useState } from 'react'

const start = [{ id: 'a', name: 'Ada' }, { id: 'b', name: 'Bea' }]

export function GuestList() {
  const [guests, setGuests] = useState(start)
  return (
    <>
      <button onClick={() => setGuests(guests.slice(1))}>Remove the first</button>
      {guests.map((guest) => <Row key={guest.id} name={guest.name} />)}
    </>
  )
}

function Row({ name }: { name: string }) {
  const [note, setNote] = useState('')
  return <label>{name} <input value={note} onChange={(e) => setNote(e.target.value)} /></label>
}
