import { useEffect, useRef } from 'react'

/** What the library gives you. `load` always starts at the beginning. */
export type Player = {
  load: (song: string) => void
  setSpeed: (speed: number) => void
  onEnd: (listener: () => void) => void
  destroy: () => void
}

type Props = {
  song: string
  speed: number
  onEnd: () => void
  /** Makes a player in an element, and empties the element first. */
  makePlayer: (box: HTMLElement) => Player
}

export function SongBox({ song, speed, onEnd, makePlayer }: Props) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const player = makePlayer(box.current!)
    player.onEnd(onEnd)
    player.load(song)
    player.setSpeed(speed)
  }, [song, speed, onEnd, makePlayer])

  return <div ref={box}>{`Song of the ${song}`}</div>
}
