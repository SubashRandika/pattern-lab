import { useSyncExternalStore } from 'react'

export type Running = { project: string; minutes: number; saving: boolean } | null

// A store, because the header and the week read it, and it goes on when the week page closes.
let running: Running = null
let clock: ReturnType<typeof setInterval> | undefined
const listeners = new Set<() => void>()
const set = (next: Running) => {
  running = next
  listeners.forEach((listener) => listener())
}

export const timer = {
  get: () => running,
  start(project: string) {
    set({ project, minutes: 0, saving: false })
    clearInterval(clock)
    clock = setInterval(() => timer.tick(), 60_000)
  },
  tick: () => running && set({ ...running, minutes: running.minutes + 1 }),
  markSaving: () => running && set({ ...running, saving: true }),
  clear() {
    clearInterval(clock)
    set(null)
  },
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => { listeners.delete(listener) }
  },
}

export const useTimer = () => useSyncExternalStore(timer.subscribe, timer.get, () => null)
