import { useEffect, useEffectEvent } from 'react'
import { playClick } from './sound'

function Ticker({ bpm, onTick }: { bpm: number; onTick: () => void }) {
  useEffect(() => {
    const timer = setInterval(onTick, 60_000 / bpm)
    return () => clearInterval(timer)
  }, [bpm, onTick])
  return <p>{bpm} beats a minute</p>
}

export function Metronome({ bpm, volume }: { bpm: number; volume: number }) {
  const onBeat = useEffectEvent(() => playClick(volume))
  return <Ticker bpm={bpm} onTick={onBeat} />
}
