import { useRef, useState } from 'react'
import type { Line } from './lines'
import { topRow, visibleRows } from './visible'

export function LogView({ lines, height, rowHeight }: { lines: Line[]; height: number; rowHeight: number }) {
  const box = useRef<HTMLDivElement>(null)
  const [top, setTop] = useState(0)
  const [target, setTarget] = useState('')
  const { first, last } = visibleRows(top, height, rowHeight, lines.length, 3)

  function goTo(lineNumber: number) {
    const row = Math.min(Math.max(lineNumber, 1), lines.length) - 1
    if (box.current) box.current.scrollTop = row * rowHeight
    setTop(row)
  }

  return (
    <>
      <form onSubmit={(event) => { event.preventDefault(); goTo(Number(target)) }}>
        <label>Go to line <input type="number" value={target} onChange={(event) => setTarget(event.target.value)} /></label>
        <button>Go</button>
      </form>
      <div
        ref={box} role="region" aria-label="Log lines" tabIndex={0} style={{ height, overflowY: 'auto' }}
        onScroll={(event) => setTop(topRow(event.currentTarget.scrollTop, rowHeight))}
      >
        <ul style={{ position: 'relative', height: lines.length * rowHeight, margin: 0, padding: 0 }}>
          {lines.slice(first, last).map((line, i) => (
            <li key={line.id} aria-posinset={first + i + 1} aria-setsize={lines.length} style={{ position: 'absolute', top: (first + i) * rowHeight }}>
              {line.text}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
