import { type Answer, type Chore, createChoreList } from './chore-list'

// A slow server for the flat: 0.8 seconds for each answer. Only your own chores can be ticked.
let saved: Chore[] = [
  { id: 'bins', title: 'Take the bins out', done: false, who: 'You' },
  { id: 'bathroom', title: 'Clean the bathroom', done: false, who: 'Sam' },
]
const listeners = new Set<(chore: Chore) => void>()
const wait = () => new Promise((resolve) => setTimeout(resolve, 800))

const ChoreList = createChoreList({
  chores: saved,
  async tickChore(id, done): Promise<Answer> {
    await wait()
    const chore = saved.find((c) => c.id === id)!
    if (chore.who !== 'You') return { ok: false, reason: `It is ${chore.who}’s turn this week.` }
    saved = saved.map((c) => (c.id === id ? { ...c, done } : c))
    return { ok: true, chore: { ...chore, done } }
  },
  async addChore(title, id = `chore-${saved.length + 1}`): Promise<Answer> {
    await wait()
    if (saved.some((c) => c.title === title)) return { ok: false, reason: 'It is already on the list.' }
    const chore = { id, title, done: false, who: saved.length % 2 ? 'Kofi' : 'Ana' }
    saved = [...saved, chore]
    return { ok: true, chore }
  },
  subscribe(listener) {
    listeners.add(listener)
    return () => void listeners.delete(listener)
  },
})

function flatmateAdds() {
  const chore = { id: `kofi-${saved.length}`, title: `Descale the kettle (${saved.length})`, done: false, who: 'Kofi' }
  saved = [...saved, chore]
  listeners.forEach((listener) => listener(chore))
}

export function App() {
  return (
    <>
      <ChoreList />
      <button onClick={flatmateAdds}>Kofi adds a chore</button>
    </>
  )
}
