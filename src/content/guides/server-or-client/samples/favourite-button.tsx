'use client'

import { useSyncExternalStore } from 'react'

function subscribe(check: () => void) {
  window.addEventListener('storage', check)
  return () => window.removeEventListener('storage', check)
}

export function FavouriteButton({ id }: { id: string }) {
  const key = `favourite-${id}`
  const favourite = useSyncExternalStore(subscribe, () => localStorage.getItem(key) === 'yes', () => false)

  function toggle() {
    localStorage.setItem(key, favourite ? 'no' : 'yes')
    // The browser tells only the other tabs.
    window.dispatchEvent(new Event('storage'))
  }

  return <button aria-pressed={favourite} onClick={toggle}>My favourite</button>
}
