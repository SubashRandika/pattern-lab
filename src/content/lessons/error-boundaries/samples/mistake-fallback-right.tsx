import { ErrorBoundary } from './error-boundary'
import { parcels } from './parcels'
import { Status, VanMap } from './parts'

export function ParcelPage() {
  const parcel = parcels['PX-2210']!
  return (
    <ErrorBoundary fallback={<p>Something went wrong.</p>}>
      <Status parcel={parcel} />
      <ErrorBoundary fallback={<p>The map is not available.</p>}>
        <VanMap parcel={parcel} />
      </ErrorBoundary>
    </ErrorBoundary>
  )
}
