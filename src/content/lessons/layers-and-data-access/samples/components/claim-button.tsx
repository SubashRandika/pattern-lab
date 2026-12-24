// components/claim-button.tsx
'use client'
import { useActionState } from 'react'
import { claimItem } from '../data/items'

const messages = {
  claimed: 'It is yours.',
  'too-late': 'Someone else has claimed it.',
  failed: 'That did not work. Please try again.',
}

export function ClaimButton({ id }: { id: number }) {
  const [result, claim, pending] = useActionState(async () => {
    try {
      return await claimItem(id)
    } catch {
      return 'failed'
    }
  }, null)

  return (
    <form action={claim}>
      <button disabled={pending}>Claim it</button>
      <p role="status">{result && messages[result]}</p>
    </form>
  )
}
