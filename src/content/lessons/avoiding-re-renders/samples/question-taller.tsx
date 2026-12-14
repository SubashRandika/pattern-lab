import { useState, type ReactNode } from 'react'

function Resizable({ children }: { children: ReactNode }) {
  const [height, setHeight] = useState(200)
  return (
    <div style={{ height }}>
      <Size height={height} />
      {children}
      <button onClick={() => setHeight(height + 50)}>Taller</button>
    </div>
  )
}

function Size({ height }: { height: number }) {
  return <p>{height} px</p>
}

function Chart() {
  return <svg role="img" aria-label="Sales" />
}

export function Page() {
  return (
    <Resizable>
      <Chart />
    </Resizable>
  )
}
