import { useState } from 'react'

// Everyone needs it, so it is an option.
export function usePageToggle({ startOn = true } = {}) {
  const [on, setOn] = useState(startOn)
  return { on, toggle: () => setOn(!on), reset: () => setOn(startOn) }
}
