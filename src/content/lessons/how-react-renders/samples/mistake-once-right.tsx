import { useState } from 'react'

export function Ticket({ draw }: { draw: () => number }) {
  const [number] = useState(draw)
  const [big, setBig] = useState(false)
  return <button onClick={() => setBig(!big)}>Your number: {number}</button>
}
