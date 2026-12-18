import { useCallback, useReducer } from 'react'

type History<T> = { past: T[]; present: T; future: T[] }
type Step<T> = { type: 'set'; value: T } | { type: 'undo' } | { type: 'redo' }

function travel<T>(history: History<T>, step: Step<T>): History<T> {
  const { past, present, future } = history
  if (step.type === 'set') return { past: [...past, present], present: step.value, future: [] }
  if (step.type === 'undo' && past.length > 0) return { past: past.slice(0, -1), present: past.at(-1)!, future: [present, ...future] }
  if (step.type === 'redo' && future.length > 0) return { past: [...past, present], present: future[0]!, future: future.slice(1) }
  return history
}

export function useHistory<T>(start: T) {
  const [history, dispatch] = useReducer(travel<T>, { past: [], present: start, future: [] })
  const set = useCallback((value: T) => dispatch({ type: 'set', value }), [])
  const undo = useCallback(() => dispatch({ type: 'undo' }), [])
  const redo = useCallback(() => dispatch({ type: 'redo' }), [])
  return { value: history.present, set, undo, redo, canUndo: history.past.length > 0, canRedo: history.future.length > 0 }
}
