import { useEffect } from 'react'

type Join = (room: string) => () => void

// eslint-disable-next-line react-hooks/exhaustive-deps
const useMount = (start: () => () => void) => useEffect(start, [])

export function Chat({ room, join }: { room: string; join: Join }) {
  useMount(() => join(room))
  return <h2>{room}</h2>
}
