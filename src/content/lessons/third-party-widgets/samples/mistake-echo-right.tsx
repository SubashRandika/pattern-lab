import { useEffect, useRef, useState } from 'react'
import { TileMap } from './tile-map'

export function ClubMap() {
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<TileMap>(null)
  const [zoom, setZoom] = useState(1)

  useEffect(() => {
    const made = new TileMap(box.current!)
    made.on('view', (view) => setZoom(view.zoom))
    map.current = made
    return () => made.destroy()
  }, [])

  function showAll() {
    map.current?.setView({ x: 50, y: 50, zoom: 1 })
  }

  return (
    <>
      <div ref={box} />
      <p>Zoom: {zoom} <button onClick={showAll}>Show all</button></p>
    </>
  )
}
