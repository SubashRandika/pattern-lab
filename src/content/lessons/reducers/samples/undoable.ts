export type History<S> = { past: S[]; present: S; future: S[] }
export type Undo = { type: 'undone' } | { type: 'redone' }

const isUndo = (action: { type: string }): action is Undo => action.type === 'undone' || action.type === 'redone'

/** Wraps any reducer and gives it undo and redo. The reducer inside knows nothing about it. */
export function undoable<S, A extends { type: string }>(reducer: (state: S, action: A) => S) {
  return (history: History<S>, action: A | Undo): History<S> => {
    const { past, present, future } = history
    if (!isUndo(action)) {
      const next = reducer(present, action)
      return next === present ? history : { past: [...past, present], present: next, future: [] }
    }
    if (action.type === 'undone') {
      const previous = past.at(-1)
      return previous === undefined ? history : { past: past.slice(0, -1), present: previous, future: [present, ...future] }
    }
    const [next, ...rest] = future
    return next === undefined ? history : { past: [...past, present], present: next, future: rest }
  }
}
