import { useEffect, useLayoutEffect, useRef } from 'react'
import { playClick } from './sound'

export function Metronome({ bpm, volume }: { bpm: number; volume: number }) {
  const latestVolume = useRef(volume)
  useLayoutEffect(() => {
    latestVolume.current = volume
  }, [volume])

  useEffect(() => {
    const timer = setInterval(() => {
      playClick(latestVolume.current)
    }, 60_000 / bpm)
    return () => clearInterval(timer)
  }, [bpm])

  return <p>{bpm} beats a minute</p>
}
