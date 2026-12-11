import { useState } from 'react'

type Options = { maxClicks?: number; canTurnOff?: () => boolean }

export function useToggle({ maxClicks = Infinity, canTurnOff }: Options = {}) {
  const [on, setOn] = useState(false)
  const [clicks, setClicks] = useState(0)

  function toggle() {
    setClicks(clicks + 1)
    if (clicks >= maxClicks) return
    if (on && canTurnOff && !canTurnOff()) return
    setOn(!on)
  }
  return { on, toggle }
}
