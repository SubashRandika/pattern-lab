import { useState } from 'react'

export function PackButton({ id, send }: { id: string; send: (id: string) => void }) {
  const [packed, setPacked] = useState(false)
  if (packed) send(id)

  return <button onClick={() => setPacked(true)}>{packed ? 'Packed' : 'Pack'}</button>
}
