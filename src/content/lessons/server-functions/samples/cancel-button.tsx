'use client'

import { useTransition } from 'react'
import { cancelShift } from './cancel-shift'

export function CancelButton({ id, title }: { id: string; title: string }) {
  const [isPending, startTransition] = useTransition()

  function cancel() {
    if (isPending) return
    startTransition(() => cancelShift(id))
  }

  return (
    <button onClick={cancel} aria-disabled={isPending}>
      {isPending ? 'Cancelling…' : `Cancel ${title}`}
    </button>
  )
}
