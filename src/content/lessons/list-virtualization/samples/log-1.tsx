import type { Line } from './lines'

export function LogView({ lines }: { lines: Line[] }) {
  return (
    <div role="region" aria-label="Log lines" tabIndex={0} style={{ height: 400, overflowY: 'auto' }}>
      <ul>
        {lines.map((line) => <li key={line.id}>{line.text}</li>)}
      </ul>
    </div>
  )
}
