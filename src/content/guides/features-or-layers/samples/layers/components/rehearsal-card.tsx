// components/rehearsal-card.tsx
'use client'
import { useActionState } from 'react'
import { reportLate } from '../data/rehearsals'
import { waitsForBreak } from '../rules/lateness'

export function RehearsalCard({ id, start }: { id: number; start: string }) {
  const [late, report] = useActionState(async (_: number, form: FormData) => {
    const minutes = Number(form.get('minutes'))
    await reportLate(id, minutes)
    return minutes
  }, 0)

  return (
    <form action={report}>
      <h2>Rehearsal at {start}</h2>
      <label>
        Minutes late
        <input name="minutes" type="number" min={1} required />
      </label>
      <button>Tell the choir</button>
      <p role="status">
        {late > 0 && (waitsForBreak(late) ? 'Wait for a break.' : 'Come in.')}
      </p>
    </form>
  )
}
