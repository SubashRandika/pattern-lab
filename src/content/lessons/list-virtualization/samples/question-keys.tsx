import { useState } from 'react'
import type { Line } from './lines'
import { PinRow } from './pin-row'
import { topRow, visibleRows } from './visible'

export function LogView({ lines }: { lines: Line[] }) {
  const [top, setTop] = useState(0)
  const { first, last } = visibleRows(top, 200, 20, lines.length, 2)
  return (
    <div role="region" aria-label="Log lines" tabIndex={0} style={{ height: 200, overflowY: 'auto' }} onScroll={(event) => setTop(topRow(event.currentTarget.scrollTop, 20))}>
      <ul style={{ position: 'relative', height: lines.length * 20 }}>
        {lines.slice(first, last).map((line, index) => (
          <PinRow key={index} line={line} top={(first + index) * 20} />
        ))}
      </ul>
    </div>
  )
}
