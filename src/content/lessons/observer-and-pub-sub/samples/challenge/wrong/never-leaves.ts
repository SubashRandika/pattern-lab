import { useEffect, useEffectEvent } from 'react'

type Listener<T> = (event: T) => void

export type Bus<T> = {
  /** Returns a function that stops listening. */
  listen: (listener: Listener<T>) => () => void
  tell: (event: T) => void
}

export function createBus<T>(): Bus<T> {
  const listeners = new Set<Listener<T>>()

  return {
    listen(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    tell(event) {
      for (const listener of [...listeners]) {
        try {
          listener(event)
        } catch (error) {
          console.error(error)
        }
      }
    },
  }
}

export function useListen<T>(bus: Bus<T>, react: Listener<T>) {
  const onEvent = useEffectEvent(react)

  useEffect(() => {
    bus.listen((event) => onEvent(event))
  }, [bus])
}
