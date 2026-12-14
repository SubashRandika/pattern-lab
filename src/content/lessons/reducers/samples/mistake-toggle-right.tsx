import { useState } from 'react'

export function RepeatButton() {
  const [repeat, setRepeat] = useState(false)
  return <button aria-pressed={repeat} onClick={() => setRepeat(!repeat)}>Repeat</button>
}
