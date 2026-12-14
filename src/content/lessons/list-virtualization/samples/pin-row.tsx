import { useState } from 'react'
import type { Line } from './lines'

/** A row that remembers whether it is pinned. */
export function PinRow({ line, top }: { line: Line; top: number }) {
  const [pinned, setPinned] = useState(false)
  return (
    <li style={{ position: 'absolute', top }}>
      {line.text}
      <button aria-pressed={pinned} onClick={() => setPinned(!pinned)}>Pin line {line.id}</button>
    </li>
  )
}
