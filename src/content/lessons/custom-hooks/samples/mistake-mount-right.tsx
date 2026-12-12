import { useEffect } from 'react'

type Join = (room: string) => () => void

const useRoom = (room: string, join: Join) => useEffect(() => join(room), [room, join])

export function Chat({ room, join }: { room: string; join: Join }) {
  useRoom(room, join)
  return <h2>{room}</h2>
}
