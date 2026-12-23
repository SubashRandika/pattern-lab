import { useEffect, useState } from 'react'

export function HeldTime({ time }: { time: string }) {
  const [held, setHeld] = useState(false)

  useEffect(() => {
    if (!held) return
    const timer = setTimeout(() => setHeld(false), 5 * 60_000)
    return () => clearTimeout(timer)
  }, [held])

  if (held) return <p role="status">{time} is held for you for 5 minutes.</p>
  return <button onClick={() => setHeld(true)}>Hold {time}</button>
}
