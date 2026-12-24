import { useEffect, useEffectEvent, useState } from 'react'
import { playClick } from './sound'

export function Metronome({ bpm, volume }: { bpm: number; volume: number }) {
  const [beats, setBeats] = useState(0)

  const onBeat = useEffectEvent(() => {
    playClick(volume)
    setBeats((n) => n + 1)
  })

  useEffect(() => {
    const timer = setInterval(() => onBeat(), 60_000 / bpm)
    return () => clearInterval(timer)
  }, [bpm])

  return <p>Beats: {beats}</p>
}
