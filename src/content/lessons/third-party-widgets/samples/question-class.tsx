import { useEffect, useRef, useState } from 'react'
import { TileMap } from './tile-map'

export function ClubMap() {
  const box = useRef<HTMLDivElement>(null)
  const [wide, setWide] = useState(false)

  useEffect(() => {
    const map = new TileMap(box.current!) // adds the class "has-map"
    return () => map.destroy()
  }, [])

  return (
    <>
      <div ref={box} className={wide ? 'map wide' : 'map'} />
      <button onClick={() => setWide(true)}>Wide</button>
    </>
  )
}
