import { memo, useState } from 'react'
import type { Line } from './lines'
import { visibleRows } from './visible'

const Row = memo(function Row({ line, index, rowHeight }: { line: Line; index: number; rowHeight: number }) {
  return <li style={{ position: 'absolute', top: index * rowHeight, height: rowHeight }}>{line.text}</li>
})

export function LogView({ lines, height, rowHeight }: { lines: Line[]; height: number; rowHeight: number }) {
  const [scrollTop, setScrollTop] = useState(0)
  const { first, last } = visibleRows(Math.floor(scrollTop / rowHeight), height, rowHeight, lines.length, 3)
  return (
    <div role="region" aria-label="Log lines" tabIndex={0} style={{ height, overflowY: 'auto' }} onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}>
      <ul style={{ position: 'relative', height: lines.length * rowHeight, margin: 0, padding: 0 }}>
        {lines.slice(first, last).map((line, i) => <Row key={line.id} line={line} index={first + i} rowHeight={rowHeight} />)}
      </ul>
    </div>
  )
}
