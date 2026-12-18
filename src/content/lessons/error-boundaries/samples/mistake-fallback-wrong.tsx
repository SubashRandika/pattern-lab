import { ErrorBoundary } from './error-boundary'
import { describeVan, parcels, type Parcel } from './parcels'
import { Status, VanMap } from './parts'

function SmallMap({ parcel }: { parcel: Parcel }) {
  return <p>Near {describeVan(parcel.van)}</p>
}

export function ParcelPage() {
  const parcel = parcels['PX-2210']!
  return (
    <ErrorBoundary fallback={<p>Something went wrong.</p>}>
      <Status parcel={parcel} />
      <ErrorBoundary fallback={<SmallMap parcel={parcel} />}>
        <VanMap parcel={parcel} />
      </ErrorBoundary>
    </ErrorBoundary>
  )
}
