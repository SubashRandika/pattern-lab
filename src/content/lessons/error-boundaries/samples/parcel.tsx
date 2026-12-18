import { useState } from 'react'
import { ErrorBoundary } from './error-boundary'
import { parcels, type Parcel } from './parcels'
import { Status, Suggestions, VanMap } from './parts'
import { report } from './report'

function Details({ parcel }: { parcel: Parcel }) {
  return (
    <>
      <Status parcel={parcel} />
      <ErrorBoundary fallback={<p>The map is not available.</p>} onError={report}>
        <VanMap parcel={parcel} />
      </ErrorBoundary>
      <ErrorBoundary fallback={<p>Suggestions are not available.</p>} onError={report}>
        <Suggestions parcel={parcel} />
      </ErrorBoundary>
    </>
  )
}

export function ParcelPage() {
  const [id, setId] = useState('PX-1042')
  return (
    <>
      <nav>
        {Object.keys(parcels).map((p) => (
          <button key={p} aria-pressed={p === id} onClick={() => setId(p)}>{p}</button>
        ))}
      </nav>
      <h1>Parcel {id}</h1>
      <Details key={id} parcel={parcels[id]!} />
    </>
  )
}
