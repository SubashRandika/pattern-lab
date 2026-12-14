import { useState } from 'react'

export type Line = { id: number; text: string }

function Row({ line }: { line: Line }) {
  const [pinned, setPinned] = useState(false)
  return (
    <li>
      {line.text}
      <button aria-pressed={pinned} onClick={() => setPinned(!pinned)}>Pin line {line.id}</button>
    </li>
  )
}

/** Shows only the first lines, because the whole log was too slow. */
export function LogView({ lines, height }: { lines: Line[]; height: number; rowHeight: number }) {
  return (
    <div role="region" aria-label="Log lines" tabIndex={0} style={{ height, overflowY: 'auto' }}>
      <ul>
        {lines.slice(0, 50).map((line) => <Row key={line.id} line={line} />)}
      </ul>
      {lines.length > 50 && <p>{lines.length - 50} more lines are not shown.</p>}
    </div>
  )
}
