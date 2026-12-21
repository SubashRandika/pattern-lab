import { useEffect, useState } from 'react'

export type Store<State> = {
  get: () => State
  set: (change: (state: State) => State) => void
  subscribe: (onChange: () => void) => () => void
}

export function createStore<State>(initial: State): Store<State> {
  let state = initial
  const listeners: (() => void)[] = []
  return {
    get: () => state,
    set(change) {
      state = change(state)
      listeners.forEach((tell) => tell())
    },
    subscribe(onChange) {
      listeners.push(onChange)
      return () => {}
    },
  }
}

export function useStore<State, Part>(store: Store<State>, choose: (state: State) => Part): Part {
  const [state, setState] = useState(store.get)
  useEffect(() => store.subscribe(() => setState(store.get())), [store])
  return choose(state)
}
