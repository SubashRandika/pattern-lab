import { useEffect, useRef } from 'react'
import { TileMap } from './tile-map'

function BaseMap({ maxZoom }: { maxZoom: number }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const map = new TileMap(box.current!, { maxZoom })
    return () => map.destroy()
  }, [maxZoom])

  return <div ref={box} />
}

export function ClubMap({ members }: { members: number }) {
  return (
    <section>
      <p>{members} members are out</p>
      <BaseMap maxZoom={3} />
    </section>
  )
}
