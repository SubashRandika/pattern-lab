import { useRef, useState } from 'react'

export function Session() {
  const [running, setRunning] = useState(false)
  const lock = useRef<WakeLockSentinel | null>(null)

  async function start() {
    setRunning(true)
    lock.current = await navigator.wakeLock.request('screen')
  }

  function stop() {
    setRunning(false)
    lock.current?.release()
  }

  return running ? <button onClick={stop}>Stop</button> : <button onClick={start}>Start</button>
}
