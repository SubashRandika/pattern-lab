import { z } from 'zod'

const Booking = z.object({ lane: z.number(), price: z.number() })

export function readBooking(answer: unknown) {
  const { lane, price } = Booking.parse(answer)
  return `Lane ${lane}, €${(price / 100).toFixed(2)}`
}

// The server has a new version, and answers like this:
export const answer = { lane: 4, priceCents: 1600 }
