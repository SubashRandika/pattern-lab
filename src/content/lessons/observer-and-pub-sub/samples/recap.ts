import { useEffect, useEffectEvent } from 'react'
type Listener<T> = (event: T) => void
type Bus<T> = ReturnType<typeof createBus<T>>
export function createBus<T>() {
  const listeners = new Set<Listener<T>>()
  return {
    listen(listener: Listener<T>) {
      listeners.add(listener)
      return () => void listeners.delete(listener)
    },
    tell(event: T) {
      for (const listener of [...listeners]) {
        try { listener(event) } catch (error) { reportError(error) }
      }
    },
  }
}

export function useListen<T>(bus: Bus<T>, react: Listener<T>) {
  const onEvent = useEffectEvent(react)
  useEffect(() => bus.listen((event) => onEvent(event)), [bus])
}
// Tell:   trainPassed.tell({ train: 'IC 7' })
// Listen: useListen(trainPassed, ({ train }) => ring(train))
