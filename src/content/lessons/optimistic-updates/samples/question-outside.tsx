import { useOptimistic, useState } from 'react'
import { tickChore } from './flat'

export function ChoreRow({ id, title }: { id: string; title: string }) {
  const [done, setDone] = useState(false)
  const [shownDone, setShownDone] = useOptimistic(done)

  async function tick() {
    setShownDone(!shownDone)
    const answer = await tickChore(id, !shownDone)
    if (answer.ok) setDone(answer.chore.done)
  }

  return <label><input type="checkbox" checked={shownDone} onChange={tick} /> {title}</label>
}
