import { useEffect, useState } from 'react'

export function Session() {
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const lock = navigator.wakeLock.request('screen').catch(() => null)
    return () => {
      lock.then((sentinel) => sentinel?.release())
    }
  }, [running])

  return <button onClick={() => setRunning(!running)}>{running ? 'Stop' : 'Start'}</button>
}
