import { useEffect, useRef, useState } from 'react'
import { TileMap } from './tile-map'

export function ClubMap() {
  const box = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const map = new TileMap(box.current!)
    map.on('ready', () => setReady(true))
    return () => map.destroy()
  }, [])

  return (
    <>
      {!ready && <p>Loading the map…</p>}
      <div ref={box} />
    </>
  )
}
