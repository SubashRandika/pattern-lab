import { startTransition, useOptimistic, useState } from 'react'
import { tickChore } from './flat'

export function ChoreRow({ id, title }: { id: string; title: string }) {
  const [done, setDone] = useState(false)
  const [shownDone, setShownDone] = useOptimistic(done)

  function tick() {
    startTransition(async () => {
      setShownDone(!shownDone)
      const answer = await tickChore(id, !shownDone)
      if (answer.ok) startTransition(() => setDone(answer.chore.done))
    })
  }

  return (
    <p>
      <label><input type="checkbox" checked={shownDone} onChange={tick} /> {title}</label>
      {shownDone !== done && ' Saving…'}
    </p>
  )
}
