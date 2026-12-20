import { useEffect, useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('online', onChange)
  window.addEventListener('offline', onChange)
  return () => {
    window.removeEventListener('online', onChange)
    window.removeEventListener('offline', onChange)
  }
}

/** Says when the browser has lost its connection, and calls `onBack` when it returns. */
export function OfflineNotice({ onBack }: { onBack: () => void }) {
  const online = useSyncExternalStore(subscribe, () => navigator.onLine, () => true)

  useEffect(() => {
    window.addEventListener('online', onBack)
    return () => window.removeEventListener('online', onBack)
  }, [onBack])

  return <p role="status">{online ? '' : 'You are offline. The page will try again when the connection is back.'}</p>
}
