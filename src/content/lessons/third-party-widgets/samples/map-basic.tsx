import { useEffect, useRef } from 'react'
import { TileMap, type Mark } from './tile-map'

export function MarksMap({ marks }: { marks: Mark[] }) {
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<TileMap>(null)

  useEffect(() => {
    const made = new TileMap(box.current!)
    map.current = made
    return () => {
      made.destroy()
      map.current = null
    }
  }, [])

  useEffect(() => {
    map.current?.setMarks(marks)
  }, [marks])

  return <div ref={box} />
}
