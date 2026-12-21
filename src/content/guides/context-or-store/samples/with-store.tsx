import { useSyncExternalStore } from 'react'

let amounts: Record<string, number> = {}
const listeners = new Set<() => void>()

export function setAmount(id: string, amount: number) {
  amounts = { ...amounts, [id]: amount }
  listeners.forEach((tell) => tell())
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  return () => { listeners.delete(onChange) }
}

/** The amount of one cell. A cell runs only when its own amount changes. */
export function useAmount(id: string) {
  return useSyncExternalStore(subscribe, () => amounts[id] ?? 0, () => 0)
}
