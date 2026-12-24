import { useState } from 'react'
import { Notice } from './notice'

export function BoxOffice({ left }: { left: number }) {
  const [booked, setBooked] = useState(false)

  return (
    <main>
      <h1>The Tempest</h1>
      <p>{left === 0 ? 'Sold out' : `${left} seats left`}</p>
      <button disabled={left === 0} onClick={() => setBooked(true)}
        style={{ background: '#1f5fd6', color: '#fff' }}>
        Pay €24
      </button>
      <p role="status">{booked && 'Your seat is booked'}</p>
      <Notice />
    </main>
  )
}
