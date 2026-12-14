import { useState } from 'react'
import { guests, type Guest } from './guests-data'

export function Guests() {
  const [chosenId, setChosenId] = useState(guests[0]?.id)
  const chosen = guests.find((guest) => guest.id === chosenId)

  return (
    <>
      {guests.map((guest) => <button key={guest.id} onClick={() => setChosenId(guest.id)}>{guest.name}</button>)}
      {chosen && <Invitation key={chosen.id} guest={chosen} />}
    </>
  )
}

function Invitation({ guest }: { guest: Guest }) {
  const [text, setText] = useState(`Dear ${guest.name}, you are invited.`)
  return <label>Invitation <textarea value={text} onChange={(e) => setText(e.target.value)} /></label>
}
