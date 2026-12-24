// app/pier.tsx
import { BoatCard } from '../features/boats'
import { NextBooking } from '../features/bookings'

// The page joins them. So boats does not need to know bookings.
export function PierPage() {
  return (
    <BoatCard name="Seal">
      <NextBooking boatId={1} />
    </BoatCard>
  )
}
