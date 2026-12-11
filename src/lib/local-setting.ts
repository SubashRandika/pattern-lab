import { useSyncExternalStore } from 'react'

/** A small value kept in Local Storage, such as a preference. Use the progress store for learning records. */
export function createSetting<T>(key: string, fallback: T, isValid: (value: unknown) => value is T) {
  const listeners = new Set<() => void>()
  let cached: { raw: string | null; value: T } | null = null
  /** Set when a save fails, so the choice still lasts for this visit. */
  let unsaved: { value: T } | null = null

  function parse(raw: string | null): T {
    if (raw === null) return fallback
    try {
      const value: unknown = JSON.parse(raw)
      return isValid(value) ? value : fallback
    } catch {
      return fallback
    }
  }

  function get(): T {
    if (unsaved) return unsaved.value
    let raw: string | null = null
    try {
      raw = localStorage.getItem(key)
    } catch { /* storage blocked: use the fallback */ }
    if (!cached || cached.raw !== raw) cached = { raw, value: parse(raw) }
    return cached.value
  }

  const notify = () => listeners.forEach((listener) => listener())
  const onOtherTab = (event: StorageEvent) => {
    if (event.key === key || event.key === null) notify()
  }

  return {
    get,
    fallback,
    set(value: T) {
      try {
        localStorage.setItem(key, JSON.stringify(value))
        unsaved = null
      } catch {
        unsaved = { value }
      }
      notify()
    },
    subscribe(listener: () => void) {
      if (listeners.size === 0) window.addEventListener('storage', onOtherTab)
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
        if (listeners.size === 0) window.removeEventListener('storage', onOtherTab)
      }
    },
  }
}

export type Setting<T> = ReturnType<typeof createSetting<T>>

export function useSetting<T>(setting: Setting<T>): T {
  return useSyncExternalStore(setting.subscribe, setting.get, () => setting.fallback)
}
