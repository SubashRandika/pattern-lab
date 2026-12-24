// components/booking-form.tsx
import { hourly } from '../constants/prices'
import { useBooking } from '../hooks/use-booking'
import type { BoatKind } from '../types/boat'
import { euros } from '../utils/price'

export function BookingForm() {
  const { kind, setKind, price } = useBooking()
  return (
    <form>
      <label>
        Boat
        <select
          value={kind}
          onChange={(e) => setKind(e.target.value as BoatKind)}
        >
          {Object.keys(hourly).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <p>Two hours: {euros(price)}</p>
    </form>
  )
}
