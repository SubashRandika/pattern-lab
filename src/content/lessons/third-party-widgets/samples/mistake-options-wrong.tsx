import { useEffect, useRef } from 'react'
import { TileMap } from './tile-map'

function BaseMap({ options }: { options: { maxZoom: number } }) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const map = new TileMap(box.current!, options)
    return () => map.destroy()
  }, [options])

  return <div ref={box} />
}

export function ClubMap({ members }: { members: number }) {
  return (
    <section>
      <p>{members} members are out</p>
      <BaseMap options={{ maxZoom: 3 }} />
    </section>
  )
}
