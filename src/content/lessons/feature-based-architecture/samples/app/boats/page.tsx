// app/boats/page.tsx
import { BoatCard } from '../../features/boats'
import { getBoats } from '../../features/boats/server'
import { NextBooking } from '../../features/bookings'

export default async function BoatsPage() {
  const fleet = await getBoats()
  return fleet.map((boat) => (
    <BoatCard key={boat.id} name={boat.name}>
      <NextBooking boatId={boat.id} />
    </BoatCard>
  ))
}
