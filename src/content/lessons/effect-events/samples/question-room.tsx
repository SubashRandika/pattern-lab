import { useEffect, useEffectEvent } from 'react'
import { connect } from './connect'

export function Rehearsal({ room, muted }: { room: string; muted: boolean }) {
  const onNote = useEffectEvent((play: () => void) => {
    if (!muted) play()
  })
  const open = useEffectEvent(() => connect(room, (play) => onNote(play)))

  useEffect(() => {
    const close = open()
    return () => close()
  }, [])

  return <p>Rehearsing in {room}</p>
}
