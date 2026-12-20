import { startTransition, useOptimistic, useState } from 'react'
import { withSaved } from './changes'
import { type Chore, firstChores, tickChore } from './flat'

type Shown = Chore & { saving?: boolean }

function withTick(chores: Shown[], id: string): Shown[] {
  return chores.map((c) => (c.id === id ? { ...c, done: !c.done, saving: true } : c))
}

export function ChoreList() {
  const [chores, setChores] = useState(firstChores)
  const [shown, tickShown] = useOptimistic<Shown[], string>(chores, withTick)
  const [refused, setRefused] = useState('')

  function tick(chore: Shown) {
    startTransition(async () => {
      tickShown(chore.id)
      const answer = await tickChore(chore.id, !chore.done)
      startTransition(() => {
        if (answer.ok) setChores((list) => withSaved(list, answer.chore))
        else setRefused(`“${chore.title}” was not ticked. ${answer.reason}`)
      })
    })
  }

  return (
    <section>
      <ul>
        {shown.map((c) => (
          <li key={c.id}>
            <label><input type="checkbox" checked={c.done} onChange={() => tick(c)} /> {c.title}</label>
            {' '}{c.saving ? 'Saving…' : c.who}
          </li>
        ))}
      </ul>
      <p role="alert">{refused}</p>
    </section>
  )
}
