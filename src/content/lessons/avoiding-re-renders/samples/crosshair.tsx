import { useState, type ReactNode } from 'react'

function Crosshair({ children }: { children: ReactNode }) {
  const [x, setX] = useState<number | null>(null)
  return (
    <div
      style={{ position: 'relative' }}
      onPointerMove={(event) => setX(event.clientX - event.currentTarget.getBoundingClientRect().left)}
      onPointerLeave={() => setX(null)}
    >
      {children}
      {x !== null && <div aria-hidden style={{ position: 'absolute', top: 0, bottom: 0, left: x, borderLeft: '1px dashed' }} />}
    </div>
  )
}

export function SalesChart({ sales }: { sales: number[] }) {
  const highest = Math.max(...sales)
  return (
    <svg viewBox={`0 0 ${sales.length * 10} 100`} role="img" aria-label="Sales per day">
      {sales.map((value, day) => {
        const height = (value / highest) * 100
        return <rect key={day} x={day * 10 + 1} y={100 - height} width={8} height={height} />
      })}
    </svg>
  )
}

export function SalesPanel({ sales }: { sales: number[] }) {
  return (
    <Crosshair>
      <SalesChart sales={sales} />
    </Crosshair>
  )
}
