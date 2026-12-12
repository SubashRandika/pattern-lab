import { useEffect, useState } from 'react'

export function useOnline(): boolean {
  const [online, setOnline] = useState(() => navigator.onLine)

  useEffect(() => {
    const connected = () => setOnline(true)
    const lost = () => setOnline(false)
    window.addEventListener('online', connected)
    window.addEventListener('offline', lost)
  }, [])

  return online
}
