import { useState } from 'react'

type Guest = { id: number; name: string; child: boolean }

const start: Guest[] = [{ id: 1, name: 'Ada', child: false }, { id: 2, name: 'Alan', child: false }]

export function Guests() {
  const [guests, setGuests] = useState(start)

  const add = (guest: Guest) => setGuests((all) => [...all, guest])
  const remove = (id: number) => setGuests((all) => all.filter((guest) => guest.id !== id))
  const toggle = (id: number) =>
    setGuests((all) => all.map((guest) => (guest.id === id ? { ...guest, child: !guest.child } : guest)))

  return (
    <>
      <ul>
        {guests.map((guest) => (
          <li key={guest.id}>
            <label><input type="checkbox" checked={guest.child} onChange={() => toggle(guest.id)} /> {guest.name} is a child</label>
            <button onClick={() => remove(guest.id)}>Remove {guest.name}</button>
          </li>
        ))}
      </ul>
      <button onClick={() => add({ id: Date.now(), name: 'Grace', child: false })}>Add Grace</button>
    </>
  )
}
