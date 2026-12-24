import { useEffect, useEffectEvent, useState } from 'react'

export function BeatCounter({ bpm }: { bpm: number }) {
  const [beats, setBeats] = useState(0)
  const onBeat = useEffectEvent(() => setBeats(beats + 1))

  useEffect(() => {
    const timer = setInterval(() => onBeat(), 60_000 / bpm)
    return () => clearInterval(timer)
  }, [bpm])

  return <p>Beats: {beats}</p>
}
