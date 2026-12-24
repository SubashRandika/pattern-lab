import type { Booking } from './booking'

const usual: Booking = { lane: 4, players: 2, price: 1600 }

export function makeBooking(changes: Partial<Booking> = {}): Booking {
  return Object.assign(usual, changes)
}
