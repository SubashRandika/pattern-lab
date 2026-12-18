import { ErrorBoundary } from './error-boundary'
import { parcels } from './parcels'
import { Status, Suggestions, VanMap } from './parts'

export function ParcelPage() {
  const parcel = parcels['PX-1042']!
  return (
    <ErrorBoundary fallback={<p>Something went wrong.</p>}>
      <h1>Parcel {parcel.id}</h1>
      <Status parcel={parcel} />
      <VanMap parcel={parcel} />
      <Suggestions parcel={parcel} />
    </ErrorBoundary>
  )
}
