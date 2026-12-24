import { useEffect, useEffectEvent } from 'react'
import { joinRoom, leaveRoom } from './rooms'

type Props = { room: string; instrument: string }

export function Rehearsal({ room, instrument }: Props) {
  const onLeave = useEffectEvent((left: string) => {
    leaveRoom(left, instrument)
  })

  useEffect(() => {
    joinRoom(room)
    return () => onLeave(room)
  }, [room])

  return <p>You play the {instrument} in {room}.</p>
}
