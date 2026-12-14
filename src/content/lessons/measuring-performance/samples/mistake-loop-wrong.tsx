import { Profiler, useState, type ReactNode } from 'react'

export function Timed({ children }: { children: ReactNode }) {
  const [times, setTimes] = useState<number[]>([])
  return (
    <>
      <Profiler id="part" onRender={(id, phase, ms) => setTimes([...times, ms])}>{children}</Profiler>
      <p>{times.length} renders measured</p>
    </>
  )
}
