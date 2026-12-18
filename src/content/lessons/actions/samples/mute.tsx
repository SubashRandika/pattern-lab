import { useState, useTransition } from 'react'
import { setMuted } from './channels'

export function MuteButton() {
  const [muted, setMutedHere] = useState(false)
  const [isPending, startTransition] = useTransition()

  function toggle() {
    startTransition(async () => {
      const now = await setMuted(!muted)
      startTransition(() => setMutedHere(now))
    })
  }

  return (
    <button aria-pressed={muted} onClick={toggle}>
      {isPending ? 'Saving…' : muted ? 'Unmute' : 'Mute'}
    </button>
  )
}
