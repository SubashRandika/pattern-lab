import { useEffect, useRef } from 'react'
import { TileMap } from './tile-map'

export function ClubMap() {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const map = new TileMap(box.current!)
    return () => map.destroy()
  }, [])

  return <div ref={box} />
}
