import { useState } from 'react'
import { Dashboard, type Widget } from './dashboard'

// As saved for one of the people who work at the museum.
const saved: Widget[] = [
  { id: 'w1', kind: 'total', title: 'Visitors today', value: 412 },
  { id: 'w2', kind: 'note', title: 'For the night shift' },
  { id: 'w3', kind: 'weather', title: 'Weather at the harbour' },
  { id: 'w4', kind: 'list', title: 'Tours', items: ['11:00 Blue Rooms', '14:00 Children'] },
]

// The weather is missing, and nothing says so. Type a note and change the order: where does the text go?
export function App() {
  const [widgets, setWidgets] = useState(saved)
  return (
    <>
      <button onClick={() => setWidgets(widgets.toReversed())}>Change the order</button>
      <Dashboard widgets={widgets} />
    </>
  )
}
