import { type FormEvent, useState } from 'react'
import { withSaved } from './changes'
import { addChore, type Answer, type Chore, firstChores, tickChore } from './flat'

export function ChoreList() {
  const [chores, setChores] = useState(firstChores)
  const [refused, setRefused] = useState('')
  const [title, setTitle] = useState('')

  function keep(answer: Answer) {
    if (answer.ok) setChores((list) => withSaved(list, answer.chore))
    else setRefused(answer.reason)
  }

  async function tick(chore: Chore) {
    keep(await tickChore(chore.id, !chore.done))
  }

  async function add(event: FormEvent) {
    event.preventDefault()
    keep(await addChore(title))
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
