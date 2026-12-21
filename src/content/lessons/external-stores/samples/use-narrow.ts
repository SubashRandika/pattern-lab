import { useSyncExternalStore } from 'react'

const narrow = '(max-width: 700px)'

function subscribe(onChange: () => void) {
  const query = window.matchMedia(narrow)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

/** Whether the window is narrow. The browser owns the answer, and React asks for it. */
export function useNarrow() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(narrow).matches, () => false)
}
