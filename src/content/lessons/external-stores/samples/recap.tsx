import { useSyncExternalStore } from 'react'

let price = 100
const listeners = new Set<() => void>()

export function placeBid(next: number) {
  price = next
  listeners.forEach((tell) => tell())
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  return () => { listeners.delete(onChange) }
}

export function Price() {
  const now = useSyncExternalStore(subscribe, () => price, () => 100)
  return <p>{now} euros</p>
}
