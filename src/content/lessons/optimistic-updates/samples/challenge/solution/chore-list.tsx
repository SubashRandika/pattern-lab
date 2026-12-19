import { type FormEvent, startTransition, useEffect, useOptimistic, useState } from 'react'

export type Chore = { id: string; title: string; done: boolean; who: string }
export type Answer = { ok: true; chore: Chore } | { ok: false; reason: string }
export type Server = {
  chores: Chore[]
  tickChore: (id: string, done: boolean) => Promise<Answer>
  addChore: (title: string, id?: string) => Promise<Answer>
  subscribe: (listener: (chore: Chore) => void) => () => void
}

type Shown = Chore & { saving?: boolean }
type Change = { type: 'tick'; id: string; done: boolean } | { type: 'add'; id: string; title: string }

function withChange(chores: Shown[], change: Change): Shown[] {
  if (change.type === 'add') return [...chores, { id: change.id, title: change.title, done: false, who: '', saving: true }]
  return chores.map((c) => (c.id === change.id ? { ...c, done: change.done, saving: true } : c))
}

function withSaved(chores: Chore[], chore: Chore): Chore[] {
  return chores.some((c) => c.id === chore.id) ? chores.map((c) => (c.id === chore.id ? chore : c)) : [...chores, chore]
}

export function createChoreList(server: Server) {
  return function ChoreList() {
    const [chores, setChores] = useState(server.chores)
    const [shown, change] = useOptimistic<Shown[], Change>(chores, withChange)
    const [refused, setRefused] = useState('')
    const [title, setTitle] = useState('')

    useEffect(() => server.subscribe((chore) => setChores((list) => withSaved(list, chore))), [])

    function keep(answer: Answer, refusal: string) {
      startTransition(() => {
        if (answer.ok) setChores((list) => withSaved(list, answer.chore))
        else setRefused(`${refusal} ${answer.reason}`)
      })
    }

    function tick(chore: Chore) {
      startTransition(async () => {
        change({ type: 'tick', id: chore.id, done: !chore.done })
        keep(await server.tickChore(chore.id, !chore.done), `“${chore.title}” was not ticked.`)
      })
    }

    function add(event: FormEvent) {
      event.preventDefault()
      const id = crypto.randomUUID()
      const typed = title
      setTitle('')
      startTransition(async () => {
        change({ type: 'add', id, title: typed })
        keep(await server.addChore(typed, id), `“${typed}” was not added.`)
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
}
