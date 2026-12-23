'use client'

import { useActionState } from 'react'
import { takeShift } from './take-shift'

export function TakeForm({ id, title }: { id: string; title: string }) {
  const [answer, take, isPending] = useActionState(takeShift, '')

  return (
    <form action={take}>
      <input type="hidden" name="shift" value={id} />
      <button>Take {title}</button>
      <p role="status">{isPending ? 'Saving…' : answer}</p>
    </form>
  )
}
