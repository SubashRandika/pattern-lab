// hooks/use-booking.ts
import { useState } from 'react'
import type { BoatKind } from '../types/boat'
import { priceOf } from '../utils/price'

export function useBooking() {
  const [kind, setKind] = useState<BoatKind>('kayak')
  return { kind, setKind, price: priceOf(kind, 2) }
}
