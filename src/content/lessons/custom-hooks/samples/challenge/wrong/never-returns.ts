import { useEffect, useState } from 'react'

export function useOnline(): boolean {
  const [online, setOnline] = useState(() => navigator.onLine)

  useEffect(() => {
    const lost = () => setOnline(false)
    window.addEventListener('offline', lost)
    return () => {
      window.removeEventListener('offline', lost)
    }
  }, [])

  return online
}
