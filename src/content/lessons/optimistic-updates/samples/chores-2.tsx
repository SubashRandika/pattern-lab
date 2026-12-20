import { useEffect, useState } from 'react'
import { type Chore, firstChores, subscribe, tickChore } from './flat'

export function ChoreList() {
  const [chores, setChores] = useState(firstChores)
  const [refused, setRefused] = useState('')

  useEffect(() => subscribe((chore) => setChores((list) => [...list, chore])), [])

  async function tick(chore: Chore) {
    const before = chores
    setChores(chores.map((c) => (c.id === chore.id ? { ...c, done: !c.done } : c)))
    const answer = await tickChore(chore.id, !chore.done)
    if (!answer.ok) {
      setChores(before)
      setRefused(answer.reason)
    }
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
      <p role="alert">{refused}</p>
    </section>
  )
}
