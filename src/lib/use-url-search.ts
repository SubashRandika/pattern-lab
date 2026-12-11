'use client'
import { useSyncExternalStore } from 'react'

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('popstate', listener)
  window.navigation?.addEventListener('currententrychange', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('popstate', listener)
    window.navigation?.removeEventListener('currententrychange', listener)
  }
}

/**
 * The query string, and a way to change it without adding to the browser history.
 * Unlike useSearchParams, changes apply at once, so it is safe behind a text box.
 */
export function useUrlSearch(): [string, (search: string) => void] {
  const search = useSyncExternalStore(subscribe, () => location.search, () => '')
  const change = (next: string) => {
    history.replaceState(null, '', location.pathname + next)
    listeners.forEach((listener) => listener())
  }
  return [search, change]
}
