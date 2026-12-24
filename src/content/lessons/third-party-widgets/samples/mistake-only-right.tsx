import { useState } from 'react'
import { firstSightings } from './sightings'
import { SightingsMap } from './sightings-map'

export function SightingsPage() {
  const [selected, setSelected] = useState('')
  const chosen = firstSightings.find((bird) => bird.id === selected)
  return (
    <>
      <SightingsMap sightings={firstSightings} onSelect={setSelected} />
      <ul>
        {firstSightings.map(({ id, label }) => (
          <li key={id}>
            <button onClick={() => setSelected(id)}>{label}</button>
          </li>
        ))}
      </ul>
      <p role="status">{chosen?.note ?? 'Choose a bird.'}</p>
    </>
  )
}
