import { useState } from 'react'

export function Seats({ book }: { book: (seats: number) => void }) {
  const [seats, setSeats] = useState('2')
  return (
    <form onSubmit={(event) => { event.preventDefault(); book(Number(seats)) }}>
      <label>Seats <input inputMode="numeric" value={seats} onChange={(event) => setSeats(event.target.value)} /></label>
      <button>Book</button>
    </form>
  )
}
