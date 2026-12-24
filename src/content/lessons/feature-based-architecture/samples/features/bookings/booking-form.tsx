// features/bookings/booking-form.tsx
'use client'
import { useState } from 'react'
import { euros } from '../../shared/money'
import { BoatPicker, priceOf, type BoatKind } from '../boats'
import { depositFor } from './deposit'

export function BookingForm() {
  const [kind, setKind] = useState<BoatKind>('kayak')
  const price = priceOf(kind, 2)
  return (
    <form>
      <BoatPicker value={kind} onChange={setKind} />
      <p>Two hours: {euros(price)}</p>
      <p>Deposit: {euros(depositFor(price))}</p>
    </form>
  )
}
