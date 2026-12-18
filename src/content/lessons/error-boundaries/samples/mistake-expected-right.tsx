import { ErrorBoundary } from './error-boundary'
import { parcels, type Parcel } from './parcels'
import { VanMap } from './parts'
import { report } from './report'

function DeliveryMap({ parcel }: { parcel: Parcel }) {
  if (!parcel.van) return <p>Delivered: there is no van to show.</p>
  return <VanMap parcel={parcel} />
}

export function ParcelPage({ id }: { id: string }) {
  return (
    <ErrorBoundary fallback={<p>The map is not available.</p>} onError={report}>
      <DeliveryMap parcel={parcels[id]!} />
    </ErrorBoundary>
  )
}
