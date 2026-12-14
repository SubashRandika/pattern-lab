import { Profiler, useState, type ReactNode } from 'react'

export function RenderCounter({ children }: { children: ReactNode }) {
  const [renders, setRenders] = useState(0)
  return (
    <>
      <Profiler id="counted" onRender={() => setRenders(renders + 1)}>
        {children}
      </Profiler>
      <p>{renders} renders</p>
    </>
  )
}
