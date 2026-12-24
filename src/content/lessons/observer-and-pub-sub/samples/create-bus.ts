type Listener<T> = (event: T) => void

export function createBus<T>() {
  const listeners = new Set<Listener<T>>()

  return {
    listen(listener: Listener<T>) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    tell(event: T) {
      for (const listener of [...listeners]) {
        try {
          listener(event)
        } catch (error) {
          reportError(error)
        }
      }
    },
  }
}

export type Bus<T> = ReturnType<typeof createBus<T>>
