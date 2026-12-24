import { expect, test } from 'vitest'
import { Booking } from './booking'
import { priceOf } from './price'

// A rule: the smallest test, with every edge.
test.each([
  [2, 16, 1000],
  [2, 17, 1600],
])('%i players at %i:00 pay %i', (players, hour, price) => {
  expect(priceOf(players, hour)).toBe(price)
})

// An agreement: ask the other side, and check its answer.
test('the server answers with a Booking', async () => {
  const response = await fetch(`${process.env.API_URL}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ players: 2 }),
  })
  expect(Booking.safeParse(await response.json()).success).toBe(true)
})
