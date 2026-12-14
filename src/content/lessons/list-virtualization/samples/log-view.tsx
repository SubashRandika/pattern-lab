import { memo, useState } from 'react'
import { makeLines, type Line } from './lines'
import { topRow, visibleRows } from './visible'

type RowProps = { line: Line; index: number; total: number; rowHeight: number }

const Row = memo(function Row({ line, index, total, rowHeight }: RowProps) {
  return (
    <li
      aria-posinset={index + 1} aria-setsize={total}
      style={{ position: 'absolute', top: index * rowHeight, height: rowHeight, insetInline: 0 }}
    >
      {line.text}
    </li>
  )
})

export function LogView({ lines, height, rowHeight }: { lines: Line[]; height: number; rowHeight: number }) {
  const [top, setTop] = useState(0)
  const { first, last } = visibleRows(top, height, rowHeight, lines.length, 3)
  return (
    <div
      role="region" aria-label="Log lines" tabIndex={0} style={{ height, overflowY: 'auto' }}
      onScroll={(event) => setTop(topRow(event.currentTarget.scrollTop, rowHeight))}
    >
      <ul style={{ position: 'relative', height: lines.length * rowHeight, margin: 0, padding: 0 }}>
        {lines.slice(first, last).map((line, i) => (
          <Row key={line.id} line={line} index={first + i} total={lines.length} rowHeight={rowHeight} />
        ))}
      </ul>
    </div>
  )
}

const allLines = makeLines(10000)

export function App() {
  return <LogView lines={allLines} height={400} rowHeight={24} />
}
