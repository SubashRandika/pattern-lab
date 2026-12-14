import { Profiler, useRef, useState, type ReactNode } from 'react'

export function Timed({ children }: { children: ReactNode }) {
  const times = useRef<number[]>([])
  const [shown, setShown] = useState<number[]>([])
  return (
    <>
      <Profiler id="part" onRender={(id, phase, ms) => { times.current.push(ms) }}>{children}</Profiler>
      <button onClick={() => setShown([...times.current])}>Show the times</button>
      <p>{shown.length} renders measured</p>
    </>
  )
}
