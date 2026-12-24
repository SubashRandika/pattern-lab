import { useState } from 'react'
import { addSighting, firstSightings } from './sightings'
import { SightingsMap } from './sightings-map'

export function SightingsPage() {
  const [sightings, setSightings] = useState(firstSightings)
  const [selected, setSelected] = useState('')
  const [withMap, setWithMap] = useState(true)
  const chosen = sightings.find((bird) => bird.id === selected)

  return (
    <>
      <h1>Seen today</h1>
      <button onClick={() => setSightings(addSighting)}>Report a bird</button>
      <button onClick={() => setWithMap(!withMap)}>
        {withMap ? 'Hide the map' : 'Show the map'}
      </button>
      {withMap && (
        <SightingsMap sightings={sightings}
          onSelect={(id) => setSelected(id)} />
      )}
      <p role="status">{chosen ? chosen.note : 'Choose a bird.'}</p>
      {sightings.map(({ id, label }) => (
        <button key={id} aria-pressed={id === selected}
          onClick={() => setSelected(id)}>
          {label}
        </button>
      ))}
    </>
  )
}
