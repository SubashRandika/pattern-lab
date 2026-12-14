import { useState } from 'react'
import type { Line } from './lines'
import { topRow, visibleRows } from './visible'

export function LogView({ lines, height, rowHeight }: { lines: Line[]; height: number; rowHeight: number }) {
  const [top, setTop] = useState(0)
  const { first, last } = visibleRows(top, height, rowHeight, lines.length, 0)
  return (
    <div
      role="region" aria-label="Log lines" tabIndex={0} style={{ height, overflowY: 'auto' }}
      onScroll={(event) => setTop(topRow(event.currentTarget.scrollTop, rowHeight))}
    >
      <ul style={{ position: 'relative', height: lines.length * rowHeight, margin: 0, padding: 0 }}>
        {lines.slice(first, last).map((line, i) => (
          <li key={line.id} style={{ position: 'absolute', top: (first + i) * rowHeight, height: rowHeight }}>
            {line.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
