import { useState } from 'react'

/** Stands for a large charting library. */
export default function SalesChart() {
  const [zoom, setZoom] = useState(1)
  return (
    <figure aria-label="Sales chart">
      <button onClick={() => setZoom(zoom * 2)}>Zoom: {zoom}×</button>
    </figure>
  )
}
