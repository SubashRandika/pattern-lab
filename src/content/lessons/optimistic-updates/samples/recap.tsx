import { startTransition, useOptimistic, useState } from 'react'
import { withSaved } from './changes'
import { type Chore, firstChores, tickChore } from './flat'

const withTick = (chores: Chore[], id: string) => chores.map((c) => (c.id === id ? { ...c, done: !c.done } : c))

export function ChoreList() {
  const [chores, setChores] = useState(firstChores) // the truth
  const [shown, tickShown] = useOptimistic(chores, withTick) // the truth, with what is on its way
  const [refused, setRefused] = useState('')

  const tick = (chore: Chore) => startTransition(async () => {
    tickShown(chore.id) // inside a transition, so it shows at once
    const answer = await tickChore(chore.id, !chore.done)
    startTransition(() => {
      if (answer.ok) setChores((list) => withSaved(list, answer.chore)) // keep what the server kept
      else setRefused(`“${chore.title}” was not ticked. ${answer.reason}`) // the tick goes back by itself
    })
  })

  return <>
    <ul>{shown.map((c) => <li key={c.id}><label><input type="checkbox" checked={c.done} onChange={() => tick(c)} /> {c.title}</label></li>)}</ul>
    <p role="alert">{refused}</p>
  </>
}
