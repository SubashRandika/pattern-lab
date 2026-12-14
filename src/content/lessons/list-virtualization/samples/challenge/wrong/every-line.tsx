import { useState } from 'react'

export type Line = { id: number; text: string }

function Row({ line, index, total, rowHeight }: { line: Line; index: number; total: number; rowHeight: number }) {
  const [pinned, setPinned] = useState(false)
  return (
    <li aria-posinset={index + 1} aria-setsize={total} style={{ position: 'absolute', top: index * rowHeight, height: rowHeight }}>
      {line.text}
      <button aria-pressed={pinned} onClick={() => setPinned(!pinned)}>Pin line {line.id}</button>
    </li>
  )
}

export function LogView({ lines, height, rowHeight }: { lines: Line[]; height: number; rowHeight: number }) {
  const first = 0
  const last = lines.length
  return (
    <div
      role="region" aria-label="Log lines" tabIndex={0} style={{ height, overflowY: 'auto' }}
    >
      <ul style={{ position: 'relative', height: lines.length * rowHeight, margin: 0, padding: 0 }}>
        {lines.slice(first, last).map((line, i) => (
          <Row key={line.id} line={line} index={first + i} total={lines.length} rowHeight={rowHeight} />
        ))}
      </ul>
    </div>
  )
}
