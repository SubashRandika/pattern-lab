import { useEffect, useState } from 'react'

export function BeatCounter({ bpm }: { bpm: number }) {
  const [beats, setBeats] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setBeats((n) => n + 1), 60_000 / bpm)
    return () => clearInterval(timer)
  }, [bpm])

  return <p>Beats: {beats}</p>
}
