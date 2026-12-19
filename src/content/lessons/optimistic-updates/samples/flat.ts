export type Chore = { id: string; title: string; done: boolean; who: string }
export type Answer = { ok: true; chore: Chore } | { ok: false; reason: string }

export const firstChores: Chore[] = [
  { id: 'bins', title: 'Take the bins out', done: false, who: 'You' },
  { id: 'bathroom', title: 'Clean the bathroom', done: false, who: 'Sam' },
  { id: 'plants', title: 'Water the plants', done: true, who: 'You' },
]

// The server's own copy. Each flatmate's phone shows it, and changes it.
let saved = firstChores
const rota = ['Kofi', 'Ana', 'Sam']
const listeners = new Set<(chore: Chore) => void>()
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

/** You may tick only your own chores. It takes the server 0.8 seconds to answer. */
export async function tickChore(id: string, done: boolean): Promise<Answer> {
  await wait(800)
  const chore = saved.find((c) => c.id === id)
  if (!chore) return { ok: false, reason: 'It is no longer on the list.' }
  if (chore.who !== 'You') return { ok: false, reason: `It is ${chore.who}’s turn this week.` }
  const next = { ...chore, done }
  saved = saved.map((c) => (c.id === id ? next : c))
  return { ok: true, chore: next }
}

/** The server decides who does a new chore, from the rota. It keeps the id it is given, or makes one. */
export async function addChore(title: string, id = `chore-${saved.length + 1}`): Promise<Answer> {
  await wait(800)
  if (saved.some((c) => c.title.toLowerCase() === title.toLowerCase())) return { ok: false, reason: 'It is already on the list.' }
  const chore = { id, title, done: false, who: rota[saved.length % rota.length]! }
  saved = [...saved, chore]
  return { ok: true, chore }
}

/** Tells the page about chores that flatmates add on their phones. */
export function subscribe(listener: (chore: Chore) => void) {
  listeners.add(listener)
  return () => void listeners.delete(listener)
}

/** A flatmate adds a chore on their phone. */
export function flatmateAdds(who: string, title: string) {
  const chore = { id: `${who}-${saved.length}`, title, done: false, who }
  saved = [...saved, chore]
  listeners.forEach((listener) => listener(chore))
}
