import { useState } from 'react'

type Seat = { row: string; number: number }

const seats: Seat[] = [{ row: 'A', number: 1 }, { row: 'A', number: 2 }]

export function SeatPicker() {
  const [seat, setSeat] = useState<Seat | null>(null)

  return (
    <>
      {seats.map((s) => <button key={s.row + s.number} onClick={() => setSeat(s)}>{s.row}{s.number}</button>)}
      <p>{seat ? `Your seat: ${seat.row}${seat.number}` : 'Choose a seat'}</p>
    </>
  )
}
