import { ErrorBoundary } from './error-boundary'
import { parcels } from './parcels'
import { VanMap } from './parts'
import { report } from './report'

export function ParcelPage({ id }: { id: string }) {
  return (
    <ErrorBoundary fallback={<p>The map is not available.</p>} onError={report}>
      <VanMap parcel={parcels[id]!} />
    </ErrorBoundary>
  )
}
