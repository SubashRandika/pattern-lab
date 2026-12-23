import { useState } from 'react'

export function BookTime({ book }: { book(): Promise<void> }) {
  const [booked, setBooked] = useState(false)
  return (
    <>
      <button onClick={async () => { await book(); setBooked(true) }}>Book 09:30</button>
      <p role="status">{booked ? 'Booked' : ''}</p>
    </>
  )
}
