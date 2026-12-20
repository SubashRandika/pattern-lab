import { type FormEvent, useEffect, useState } from 'react'

export type Chore = { id: string; title: string; done: boolean; who: string }
export type Answer = { ok: true; chore: Chore } | { ok: false; reason: string }
export type Server = {
  chores: Chore[]
  tickChore: (id: string, done: boolean) => Promise<Answer>
  addChore: (title: string, id?: string) => Promise<Answer>
  subscribe: (listener: (chore: Chore) => void) => () => void
}

function withSaved(chores: Chore[], chore: Chore): Chore[] {
  return chores.some((c) => c.id === chore.id) ? chores.map((c) => (c.id === chore.id ? chore : c)) : [...chores, chore]
}

export function createChoreList(server: Server) {
  return function ChoreList() {
    const [chores, setChores] = useState(server.chores)
    const [refused, setRefused] = useState('')
    const [title, setTitle] = useState('')

    useEffect(() => server.subscribe((chore) => setChores((list) => withSaved(list, chore))), [])

    function keep(answer: Answer) {
      if (answer.ok) setChores((list) => withSaved(list, answer.chore))
      else setRefused(answer.reason)
    }

    async function tick(chore: Chore) {
      keep(await server.tickChore(chore.id, !chore.done))
    }

    async function add(event: FormEvent) {
      event.preventDefault()
      keep(await server.addChore(title))
      setTitle('')
    }

    return (
      <section>
        <h2>Chores</h2>
        <ul>
          {chores.map((c) => (
            <li key={c.id}>
              <label><input type="checkbox" checked={c.done} onChange={() => tick(c)} /> {c.title}</label> {c.who}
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
