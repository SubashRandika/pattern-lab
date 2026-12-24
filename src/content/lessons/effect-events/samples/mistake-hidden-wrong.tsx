import { useEffect, useEffectEvent } from 'react'
import { playClick } from './sound'

export function Metronome({ bpm, volume }: { bpm: number; volume: number }) {
  const onBeat = useEffectEvent(() => playClick(volume))
  const start = useEffectEvent(() => {
    return setInterval(() => onBeat(), 60_000 / bpm)
  })

  useEffect(() => {
    const timer = start()
    return () => clearInterval(timer)
  }, [])

  return <p>{bpm} beats a minute</p>
}
