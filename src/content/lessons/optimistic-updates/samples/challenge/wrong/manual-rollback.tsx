import { type FormEvent, useEffect, useState } from 'react'

export type Chore = { id: string; title: string; done: boolean; who: string }
export type Answer = { ok: true; chore: Chore } | { ok: false; reason: string }
export type Server = {
  chores: Chore[]
  tickChore: (id: string, done: boolean) => Promise<Answer>
  addChore: (title: string, id?: string) => Promise<Answer>
  subscribe: (listener: (chore: Chore) => void) => () => void
}

type Shown = Chore & { saving?: boolean }

function withSaved(chores: Shown[], chore: Chore): Shown[] {
  return chores.some((c) => c.id === chore.id) ? chores.map((c) => (c.id === chore.id ? chore : c)) : [...chores, chore]
}

export function createChoreList(server: Server) {
  return function ChoreList() {
    const [chores, setChores] = useState<Shown[]>(server.chores)
    const [refused, setRefused] = useState('')
    const [title, setTitle] = useState('')

    useEffect(() => server.subscribe((chore) => setChores((list) => withSaved(list, chore))), [])

    // Show the change at once, and put the old list back if the server says no.
    async function save(before: Shown[], shown: Shown[], send: Promise<Answer>, refusal: string) {
      setChores(shown)
      const answer = await send
      if (answer.ok) setChores((list) => withSaved(list, answer.chore))
      else {
        setChores(before)
        setRefused(`${refusal} ${answer.reason}`)
      }
    }

    function tick(chore: Chore) {
      const shown = chores.map((c) => (c.id === chore.id ? { ...c, done: !c.done, saving: true } : c))
      save(chores, shown, server.tickChore(chore.id, !chore.done), `“${chore.title}” was not ticked.`)
    }

    function add(event: FormEvent) {
      event.preventDefault()
      const id = crypto.randomUUID()
      setTitle('')
      const shown = [...chores, { id, title, done: false, who: '', saving: true }]
      save(chores, shown, server.addChore(title, id), `“${title}” was not added.`)
    }

    return (
      <section>
        <h2>Chores</h2>
        <ul>
          {chores.map((c) => (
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
