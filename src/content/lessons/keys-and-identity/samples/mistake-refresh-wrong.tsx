import { useState } from 'react'

export function Sales() {
  const [points, setPoints] = useState([3, 5, 4])
  return (
    <>
      <button onClick={() => setPoints([...points, 6])}>Add today</button>
      <Chart key={points.length} points={points} />
    </>
  )
}

function Chart({ points }: { points: number[] }) {
  const [zoom, setZoom] = useState(1)
  return (
    <figure>
      <button onClick={() => setZoom(zoom * 2)}>Zoom: {zoom}×</button>
      <figcaption>{points.length} days</figcaption>
    </figure>
  )
}
