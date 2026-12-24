import { useEffect, useEffectEvent, useRef } from 'react'
import type { Sighting } from './sightings'
import { TileMap } from './tile-map'

type Props = { sightings: Sighting[]; onSelect: (id: string) => void }

export function SightingsMap({ sightings, onSelect }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<TileMap>(null)
  const onMark = useEffectEvent((id: string) => onSelect(id))

  useEffect(() => {
    const made = new TileMap(box.current!)
    made.on('select', (id) => onMark(id))
    map.current = made
    return () => {
      made.destroy()
      map.current = null
    }
  }, [])

  useEffect(() => {
    map.current?.setMarks(sightings)
  }, [sightings])

  return <div ref={box} />
}
