import { startTransition, useOptimistic, useState } from 'react'
import { type Change, type Shown, withChange, withSaved } from './changes'
import { type Chore, firstChores, tickChore } from './flat'

export function ChoreList() {
  const [chores, setChores] = useState(firstChores)
  const [shown, change] = useOptimistic<Shown[], Change>(chores, withChange)
  const [refused, setRefused] = useState('')

  function tick(chore: Chore) {
    startTransition(async () => {
      change({ type: 'tick', id: chore.id, done: !chore.done })
      const answer = await tickChore(chore.id, !chore.done)
      startTransition(() => {
        if (answer.ok) setChores((list) => withSaved(list, answer.chore))
        else setRefused(`“${chore.title}” was not ticked. ${answer.reason}`)
      })
    })
  }

  return (
    <>
      <ul>
        {shown.map((c) => (
          <li key={c.id}>
            <label><input type="checkbox" checked={c.done} onChange={() => tick(c)} /> {c.title}</label>
            {' '}{c.saving ? 'Saving…' : c.who}
          </li>
        ))}
      </ul>
      <p role="alert">{refused}</p>
    </>
  )
}
