import { useEffect, useEffectEvent, useRef } from 'react'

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
  const player = useRef<Player>(null)
  const onSongEnd = useEffectEvent(() => onEnd())

  useEffect(() => {
    const made = makePlayer(box.current!)
    made.onEnd(() => onSongEnd())
    player.current = made
    return () => {
      made.destroy()
      player.current = null
    }
  }, [makePlayer, song])

  useEffect(() => {
    player.current?.load(song)
  }, [song])

  useEffect(() => {
    player.current?.setSpeed(speed)
  }, [speed])

  return (
    <section>
      <h2>Song of the {song}</h2>
      <div ref={box} />
    </section>
  )
}
