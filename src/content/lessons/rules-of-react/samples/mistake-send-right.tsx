import { useState } from 'react'

export function PackButton({ id, send }: { id: string; send: (id: string) => void }) {
  const [packed, setPacked] = useState(false)

  function pack() {
    setPacked(true)
    send(id)
  }

  return <button onClick={pack} disabled={packed}>{packed ? 'Packed' : 'Pack'}</button>
}
