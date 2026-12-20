import { useEffect, useState } from 'react'

/** How long the agent has been on this call. */
export function CallTimer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  return <p>On the call for {seconds} s</p>
}
