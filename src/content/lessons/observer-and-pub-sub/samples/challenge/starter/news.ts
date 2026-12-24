import { useEffect } from 'react'

type Listener<T> = (event: T) => void

export type Bus<T> = {
  /** Returns a function that stops listening. */
  listen: (listener: Listener<T>) => () => void
  tell: (event: T) => void
}

export function createBus<T>(): Bus<T> {
  const listeners: Listener<T>[] = []

  return {
    listen(listener) {
      listeners.push(listener)
      return () => {
        listeners.pop()
      }
    },
    tell(event) {
      listeners.forEach((listener) => listener(event))
    },
  }
}

export function useListen<T>(bus: Bus<T>, react: Listener<T>) {
  useEffect(() => {
    bus.listen(react)
  }, [bus])
}
