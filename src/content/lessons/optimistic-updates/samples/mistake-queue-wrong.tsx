import { startTransition, useActionState, useOptimistic, useState } from 'react'
import { type Change, type Shown, withChange, withSaved } from './changes'
import { addChore, firstChores } from './flat'

export function ChoreList() {
  const [chores, setChores] = useState(firstChores)
  const [shown, change] = useOptimistic<Shown[], Change>(chores, withChange)
  const [, add] = useActionState(async (_: null, form: FormData) => {
    const id = crypto.randomUUID()
    const title = String(form.get('title'))
    change({ type: 'add', id, title })
    const answer = await addChore(title, id)
    if (answer.ok) startTransition(() => setChores((list) => withSaved(list, answer.chore)))
    return null
  }, null)

  return (
    <section>
      <ul>{shown.map((c) => <li key={c.id}>{c.title} {c.saving ? 'Saving…' : c.who}</li>)}</ul>
      <form action={add}>
        <label>New chore <input name="title" /></label>
        <button>Add</button>
      </form>
    </section>
  )
}
