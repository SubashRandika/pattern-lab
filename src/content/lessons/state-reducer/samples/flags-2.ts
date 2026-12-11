import { useState } from 'react'

type Options = { maxClicks?: number }

export function useToggle({ maxClicks = Infinity }: Options = {}) {
  const [on, setOn] = useState(false)
  const [clicks, setClicks] = useState(0)

  function toggle() {
    setClicks(clicks + 1)
    if (clicks >= maxClicks) return
    setOn(!on)
  }
  return { on, toggle }
}
