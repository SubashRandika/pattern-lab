import type { Booking } from './booking'

/** A usual booking. A test names only what matters to it. */
export function makeBooking(changes: Partial<Booking> = {}): Booking {
  return { lane: 4, players: 2, price: 1600, ...changes }
}
