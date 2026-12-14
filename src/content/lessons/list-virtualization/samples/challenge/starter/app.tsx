import { LogView, type Line } from './log'

const lines: Line[] = Array.from({ length: 10000 }, (_, i) => ({ id: i + 1, text: `Line ${i + 1}: GET /orders/${i % 97} 200` }))

export function App() {
  return <LogView lines={lines} height={400} rowHeight={32} />
}
