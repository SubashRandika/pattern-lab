import { useState, type ReactNode } from 'react'
import { SalesChart } from './crosshair'

function Crosshair({ chart }: { chart: () => ReactNode }) {
  const [x, setX] = useState<number | null>(null)
  return (
    <div
      style={{ position: 'relative' }}
      onPointerMove={(event) => setX(event.clientX - event.currentTarget.getBoundingClientRect().left)}
      onPointerLeave={() => setX(null)}
    >
      {chart()}
      {x !== null && <div aria-hidden style={{ position: 'absolute', top: 0, bottom: 0, left: x, borderLeft: '1px dashed' }} />}
    </div>
  )
}

export function SalesPanel({ sales }: { sales: number[] }) {
  return <Crosshair chart={() => <SalesChart sales={sales} />} />
}
