import { useState } from 'react'

type Options = { maxClicks?: number; canTurnOff?: () => boolean; countRefused?: boolean }

export function useToggle({ maxClicks = Infinity, canTurnOff, countRefused = true }: Options = {}) {
  const [on, setOn] = useState(false)
  const [clicks, setClicks] = useState(0)

  function toggle() {
    const refused = on && canTurnOff && !canTurnOff()
    if (!refused || countRefused) setClicks(clicks + 1)
    if (clicks >= maxClicks || refused) return
    setOn(!on)
  }
  return { on, toggle }
}
