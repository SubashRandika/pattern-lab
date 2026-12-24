// features/boats/boat-card.tsx
import { NextBooking } from '../bookings'

type Props = { id: number; name: string }

export function BoatCard({ id, name }: Props) {
  return (
    <article>
      <h2>{name}</h2>
      <NextBooking boatId={id} />
    </article>
  )
}
