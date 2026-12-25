// entrance-sign-container.tsx
import { useState } from 'react'
import { getBins } from './bins'

export function EntranceSignContainer() {
  const [bins] = useState(getBins)
  const open = bins.filter((bin) => bin.full < 90)
  return <p>You can bring: {open.map((bin) => bin.kind).join(', ')}</p>
}
