import { useEffect, useState } from 'react'

/** How long the agent has been on this call. */
export function CallTimer() {
  const [startedAt] = useState(() => Date.now()) // state is kept while hidden
  const [now, setNow] = useState(startedAt)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    const frame = requestAnimationFrame(tick) // shown again: catch up at once
    const timer = setInterval(tick, 1000)
    return () => {
      cancelAnimationFrame(frame)
      clearInterval(timer)
    }
  }, [])

  return <p>On the call for {Math.floor((now - startedAt) / 1000)} s</p>
}
