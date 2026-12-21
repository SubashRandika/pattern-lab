import { useEffect, useEffectEvent, useState } from 'react'

export type Store<State> = {
  get: () => State
  set: (change: (state: State) => State) => void
  subscribe: (onChange: () => void) => () => void
}

export function createStore<State>(initial: State): Store<State> {
  let state = initial
  const listeners = new Set<() => void>()
  return {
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

export function useStore<State, Part>(store: Store<State>, choose: (state: State) => Part): Part {
  const [, setPart] = useState(() => choose(store.get()))
  const onChange = useEffectEvent(() => setPart(() => choose(store.get())))
  useEffect(() => store.subscribe(() => onChange()), [store])
  return choose(store.get())
}
