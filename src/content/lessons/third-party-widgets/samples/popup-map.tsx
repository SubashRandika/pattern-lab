import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import type { Sighting } from './sightings'
import { TileMap } from './tile-map'

type Props = {
  sightings: Sighting[]
  /** The sighting whose popup is open, and what the popup shows. */
  open: string | null
  children: ReactNode
}

export function PopupMap({ sightings, open, children }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<TileMap | null>(null)
  const [popup, setPopup] = useState<HTMLElement | null>(null)

  useEffect(() => {
    const made = new TileMap(box.current!)
    made.on('ready', () => setMap(made))
    made.on('popup', (element) => setPopup(element))
    return () => made.destroy()
  }, [])

  useEffect(() => {
    map?.setMarks(sightings)
  }, [map, sightings])

  useEffect(() => {
    if (!map || open === null) return
    map.openPopup(open)
    return () => map.closePopup()
  }, [map, open])

  return (
    <>
      <div ref={box} />
      {popup && createPortal(children, popup)}
    </>
  )
}
