export type Store<State> = {
  get: () => State
  /** The state a server-rendered page starts with. */
  initial: State
  /** Makes the next state from the last one. It must be a new object, or nobody is told. */
  set: (change: (state: State) => State) => void
  /** Calls `onChange` after every change, until the function it returns is called. */
  subscribe: (onChange: () => void) => () => void
}

/** State that lives outside React. */
export function createStore<State>(initial: State): Store<State> {
  let state = initial
  const listeners = new Set<() => void>()
  return {
    initial,
    get: () => state,
    set(change) {
      const next = change(state)
      if (Object.is(next, state)) return
      state = next
      listeners.forEach((tell) => tell())
    },
    subscribe(onChange) {
      listeners.add(onChange)
      return () => { listeners.delete(onChange) }
    },
  }
}
