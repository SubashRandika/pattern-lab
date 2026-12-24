import { useEffect, useRef } from 'react'
import { TileMap } from './tile-map'

export function ClubMap() {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    new TileMap(box.current!)
  }, [])

  return <div ref={box} />
}
