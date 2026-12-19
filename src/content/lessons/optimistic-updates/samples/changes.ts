import type { Chore } from './flat'

/** What the page shows: a chore, and whether the server has still to agree. */
export type Shown = Chore & { saving?: boolean }

/** A change the page expects the server to make. */
export type Change = { type: 'tick'; id: string; done: boolean } | { type: 'add'; id: string; title: string }

/** The chores with one more change that is not saved yet. React runs it again whenever the real chores change. */
export function withChange(chores: Shown[], change: Change): Shown[] {
  switch (change.type) {
    case 'tick':
      return chores.map((c) => (c.id === change.id ? { ...c, done: change.done, saving: true } : c))
    case 'add':
      return [...chores, { id: change.id, title: change.title, done: false, who: '', saving: true }]
  }
}

/** The server's copy of a chore, in its place, or at the end when it is new. */
export function withSaved(chores: Chore[], chore: Chore): Chore[] {
  return chores.some((c) => c.id === chore.id) ? chores.map((c) => (c.id === chore.id ? chore : c)) : [...chores, chore]
}
