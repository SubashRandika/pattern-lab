import { ErrorBoundary } from './error-boundary'
import { parcels } from './parcels'
import { Status, Suggestions, VanMap } from './parts'

export function ParcelPage({ id }: { id: string }) {
  const parcel = parcels[id]!
  return (
    <>
      <h1>Parcel {id}</h1>
      <Status parcel={parcel} />
      <ErrorBoundary fallback={<p>The map is not available.</p>}>
        <VanMap parcel={parcel} />
      </ErrorBoundary>
      <ErrorBoundary fallback={<p>Suggestions are not available.</p>}>
        <Suggestions parcel={parcel} />
      </ErrorBoundary>
    </>
  )
}
