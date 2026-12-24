import { useEffect, useRef } from 'react'
import type { Sighting } from './sightings'
import { TileMap } from './tile-map'

type Props = { sightings: Sighting[]; onSelect: (id: string) => void }

export function SightingsMap({ sightings, onSelect }: Props) {
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const map = new TileMap(box.current!)
    map.on('select', onSelect)
    map.setMarks(sightings)
    return () => map.destroy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={box} />
}
