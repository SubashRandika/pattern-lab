import { useEffect, useState } from 'react'
import { playClick } from './sound'

export function Metronome({ bpm, volume }: { bpm: number; volume: number }) {
  const [beats, setBeats] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      playClick(volume)
      setBeats((n) => n + 1)
    }, 60_000 / bpm)
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bpm])

  return <p>Beats: {beats}</p>
}
