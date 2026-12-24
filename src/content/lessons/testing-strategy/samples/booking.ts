import { z } from 'zod'

export const Booking = z.object({
  lane: z.number().int().min(1).max(12),
  players: z.number().int().min(1).max(6),
  price: z.number().int().min(0), // in cents
})

export type Booking = z.infer<typeof Booking>

export async function sendBooking(players: number): Promise<Booking> {
  const response = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ players }),
  })
  if (!response.ok) throw new Error(`The server said ${response.status}`)
  return Booking.parse(await response.json())
}
