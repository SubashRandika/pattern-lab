import { useEffect, useEffectEvent } from 'react'
import { playClick } from './sound'

function Ticker({ bpm, onTick }: { bpm: number; onTick: () => void }) {
  const onBeat = useEffectEvent(() => onTick())
  useEffect(() => {
    const timer = setInterval(() => onBeat(), 60_000 / bpm)
    return () => clearInterval(timer)
  }, [bpm])
  return <p>{bpm} beats a minute</p>
}

export function Metronome({ bpm, volume }: { bpm: number; volume: number }) {
  return <Ticker bpm={bpm} onTick={() => playClick(volume)} />
}
