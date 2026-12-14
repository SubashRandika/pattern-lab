import { useState } from 'react'
import type { Line } from './lines'

export function LogView({ lines, height, rowHeight }: { lines: Line[]; height: number; rowHeight: number }) {
  const [top, setTop] = useState(0)
  const first = Math.max(0, top - 3)
  const last = Math.min(lines.length, top + Math.ceil(height / rowHeight) + 3)
  return (
    <div
      role="region" aria-label="Log lines" tabIndex={0} style={{ height, overflowY: 'auto' }}
      onScroll={(event) => setTop(Math.floor(event.currentTarget.scrollTop / rowHeight))}
    >
      <ul style={{ position: 'relative', height: lines.length * rowHeight }}>
        {lines.slice(first, last).map((line, i) => (
          <li key={line.id} aria-posinset={first + i + 1} aria-setsize={lines.length} style={{ position: 'absolute', top: (first + i) * rowHeight }}>
            {line.text}
          </li>
        ))}
      </ul>
    </div>
  )
}
