import { useEffect, useRef, useState } from 'react'
import { TileMap, type View } from './tile-map'

export function ClubMap() {
  const box = useRef<HTMLDivElement>(null)
  const map = useRef<TileMap>(null)
  const [view, setView] = useState<View>({ x: 50, y: 50, zoom: 1 })

  useEffect(() => {
    const made = new TileMap(box.current!)
    made.on('view', setView)
    map.current = made
    return () => made.destroy()
  }, [])

  useEffect(() => {
    map.current?.setView(view)
  }, [view])

  return <><div ref={box} /><p>Zoom: {view.zoom}</p></>
}
