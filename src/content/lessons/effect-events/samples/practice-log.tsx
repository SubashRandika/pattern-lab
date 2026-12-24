import { useEffect, useEffectEvent } from 'react'

type Entry = { song: string; seconds: number; bpm: number }
type Props = { song: string; bpm: number; save: (entry: Entry) => void }

/** Notes how long each song was practised, and the tempo reached. */
export function PracticeLog({ song, bpm, save }: Props) {
  const onLeft = useEffectEvent((left: string, seconds: number) => {
    if (seconds >= 10) save({ song: left, seconds, bpm })
  })

  useEffect(() => {
    const start = Date.now()
    return () => onLeft(song, Math.round((Date.now() - start) / 1000))
  }, [song])

  return <h2>{song}</h2>
}
