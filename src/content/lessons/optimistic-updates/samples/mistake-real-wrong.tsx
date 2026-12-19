import { type FormEvent, startTransition, useOptimistic, useState } from 'react'
import { type Change, type Shown, withChange } from './changes'
import { addChore, firstChores } from './flat'

export function ChoreList() {
  const [chores] = useState(firstChores)
  const [shown, change] = useOptimistic<Shown[], Change>(chores, withChange)
  const [title, setTitle] = useState('')

  function add(event: FormEvent) {
    event.preventDefault()
    const id = crypto.randomUUID()
    const typed = title
    setTitle('')
    startTransition(async () => {
      change({ type: 'add', id, title: typed })
      await addChore(typed, id)
    })
  }

  return (
    <section>
      <ul>{shown.map((c) => <li key={c.id}>{c.title} {c.saving ? 'Saving…' : c.who}</li>)}</ul>
      <form onSubmit={add}>
        <label>New chore <input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <button>Add</button>
      </form>
    </section>
  )
}
