import type { Sale } from './sales'

/** Stands for a chart that takes a while to draw. */
export function SalesChart({ points, onPick }: { points: Sale[]; onPick: (month: string) => void }) {
  return (
    <ul aria-label="Sales">
      {points.map((point) => (
        <li key={point.month}><button onClick={() => onPick(point.month)}>{point.month}: {point.amount}</button></li>
      ))}
    </ul>
  )
}
