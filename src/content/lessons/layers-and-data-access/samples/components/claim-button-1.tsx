// components/claim-button.tsx
'use client'
import { useState } from 'react'

const address = 'https://api.lost.example/items'

export function ClaimButton({ id }: { id: number }) {
  const [message, setMessage] = useState('')

  async function claim() {
    const response = await fetch(`${address}/${id}/claim`, { method: 'POST' })
    if (response.status === 409) setMessage('Someone else has claimed it.')
    else setMessage('It is yours.')
  }

  return (
    <>
      <button onClick={claim}>Claim it</button>
      <p role="status">{message}</p>
    </>
  )
}
