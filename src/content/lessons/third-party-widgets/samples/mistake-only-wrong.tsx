import { useState } from 'react'
import { firstSightings } from './sightings'
import { SightingsMap } from './sightings-map'

export function SightingsPage() {
  const [selected, setSelected] = useState('')
  const chosen = firstSightings.find((bird) => bird.id === selected)
  return (
    <>
      <SightingsMap sightings={firstSightings} onSelect={setSelected} />
      <p role="status">{chosen?.note ?? 'Choose a bird on the map.'}</p>
    </>
  )
}
