import { useEffect, useSyncExternalStore } from 'react'
import { loadWeek, type Entry } from './api'
import { useTimer } from './timer'

// The server’s copy of the week. Other features use the hooks below, never the copy itself.
let copy: Entry[] | null = null
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

/** Puts a new copy in place, and tells every part that reads it. */
export function putWeek(entries: Entry[]) {
  copy = entries
  listeners.forEach((listener) => listener())
}

/** Reads the week again. Parts that ask at the same time share one request. */
let reading: Promise<void> | null = null
export function readWeek() {
  reading ??= loadWeek().then(putWeek).finally(() => { reading = null })
  return reading
}

/** The week, read again each time a part that shows it opens. */
export function useWeek() {
  const week = useSyncExternalStore(subscribe, () => copy, () => null)
  useEffect(() => {
    void readWeek()
  }, [])
  return week
}

/** The minutes of the week, with the timer that runs now. Worked out, never kept. */
export function useWeekTotal() {
  const week = useWeek()
  const running = useTimer()
  return (week ?? []).reduce((sum, entry) => sum + entry.minutes, 0) + (running?.minutes ?? 0)
}
