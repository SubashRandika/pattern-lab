import { useActionState } from 'react'
import { setMuted } from './channels'

export function MuteButton() {
  const [muted, toggle, isPending] = useActionState((was: boolean) => setMuted(!was), false)
  return (
    <button onClick={() => toggle()}>
      {isPending ? 'Saving…' : muted ? 'Unmute' : 'Mute'}
    </button>
  )
}
