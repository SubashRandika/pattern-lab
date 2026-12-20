import { type FormEvent, startTransition, useEffect, useOptimistic, useState } from 'react'
import { type Change, type Shown, withChange, withSaved } from './changes'
import { addChore, type Answer, type Chore, firstChores, subscribe, tickChore } from './flat'

export function ChoreList() {
  const [chores, setChores] = useState(firstChores)
  const [shown, change] = useOptimistic<Shown[], Change>(chores, withChange)
  const [refused, setRefused] = useState('')
  const [title, setTitle] = useState('')

  useEffect(() => subscribe((chore) => setChores((list) => [...list, chore])), [])

  function keep(answer: Answer, refusal: string) {
    startTransition(() => {
      if (answer.ok) setChores((list) => withSaved(list, answer.chore))
      else setRefused(`${refusal} ${answer.reason}`)
    })
  }

  function tick(chore: Chore) {
    startTransition(async () => {
      change({ type: 'tick', id: chore.id, done: !chore.done })
      keep(await tickChore(chore.id, !chore.done), `“${chore.title}” was not ticked.`)
    })
  }

  function add(event: FormEvent) {
    event.preventDefault()
    const id = crypto.randomUUID()
    const typed = title
    setTitle('')
    startTransition(async () => {
      change({ type: 'add', id, title: typed })
      keep(await addChore(typed, id), `“${typed}” was not added.`)
    })
  }

  return (
    <section>
      <h2>Chores</h2>
      <ul>
        {shown.map((c) => (
          <li key={c.id}>
            <label><input type="checkbox" checked={c.done} onChange={() => tick(c)} /> {c.title}</label>
            {' '}{c.saving ? 'Saving…' : c.who}
          </li>
        ))}
      </ul>
      <form onSubmit={add}>
        <label>New chore <input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <button>Add</button>
      </form>
      <p role="alert">{refused}</p>
    </section>
  )
}
