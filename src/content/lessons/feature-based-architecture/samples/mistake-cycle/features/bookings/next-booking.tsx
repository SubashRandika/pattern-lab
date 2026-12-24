// features/bookings/next-booking.tsx
import { boatKinds } from '../boats'

const usual = boatKinds[0]

export function NextBooking({ boatId }: { boatId: number }) {
  return <p>Next booking: boat {boatId}, a {usual}</p>
}
