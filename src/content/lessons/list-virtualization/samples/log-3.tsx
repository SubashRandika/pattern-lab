import { useState } from 'react'
import type { Line } from './lines'

const step = 200

export function LogView({ lines }: { lines: Line[] }) {
  const [shown, setShown] = useState(step)
  return (
    <div role="region" aria-label="Log lines" tabIndex={0} style={{ height: 400, overflowY: 'auto' }}>
      <ul>
        {lines.slice(0, shown).map((line) => <li key={line.id}>{line.text}</li>)}
      </ul>
      {shown < lines.length && <button onClick={() => setShown(shown + step)}>Show {step} more</button>}
    </div>
  )
}
