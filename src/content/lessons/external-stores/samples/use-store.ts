import { useSyncExternalStore } from 'react'
import type { Store } from './create-store'

/** Reads the part of a store that `choose` picks. The component runs again only when that part has changed. */
export function useStore<State, Part>(store: Store<State>, choose: (state: State) => Part): Part {
  return useSyncExternalStore(
    store.subscribe,
    () => choose(store.get()),
    () => choose(store.initial),
  )
}
