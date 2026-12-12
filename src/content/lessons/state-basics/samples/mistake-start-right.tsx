import { useState } from 'react'

export function SeatMap({ readSeats }: { readSeats: () => string[] }) {
  const [seats] = useState(() => readSeats())
  const [big, setBig] = useState(false)

  return <button onClick={() => setBig(!big)}>{seats.length} seats, {big ? 'large' : 'small'}</button>
}
