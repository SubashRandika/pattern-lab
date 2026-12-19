import { type FormEvent, startTransition, useOptimistic, useState } from 'react'
import { type Change, type Shown, withChange, withSaved } from './changes'
import { addChore, firstChores } from './flat'

export function ChoreList() {
  const [chores, setChores] = useState(firstChores)
  const [shown, change] = useOptimistic<Shown[], Change>(chores, withChange)
  const [title, setTitle] = useState('')

  function add(event: FormEvent) {
    event.preventDefault()
    const id = crypto.randomUUID()
    const typed = title
    setTitle('')
    startTransition(async () => {
      change({ type: 'add', id, title: typed })
      const answer = await addChore(typed, id)
      if (answer.ok) startTransition(() => setChores((list) => withSaved(list, answer.chore)))
    })
  }

  return (
    <section>
      <ul>
        {shown.map((c) => (
          <li key={c.id}><a href={`#${c.id}`}>{c.title}</a> {c.saving ? 'Saving…' : c.who}</li>
        ))}
      </ul>
      <form onSubmit={add}>
        <label>New chore <input value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <button>Add</button>
      </form>
    </section>
  )
}
