import { useEffect, useEffectEvent } from 'react'
import { playClick } from './sound'

export function Metronome({ bpm, volume }: { bpm: number; volume: number }) {
  const onBeat = useEffectEvent(() => playClick(volume))

  useEffect(() => {
    const timer = setInterval(() => onBeat(), 60_000 / bpm)
    return () => clearInterval(timer)
  }, [bpm])

  return <p>{bpm} beats a minute</p>
}
