import { expect, test } from 'vitest'
import { Booking } from './booking'

// Runs against the test server, with every change of the page or the server.
test('the server answers a new booking with a Booking', async () => {
  const response = await fetch(`${process.env.API_URL}/api/bookings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ players: 3 }),
  })
  expect(response.status).toBe(201)
  expect(Booking.parse(await response.json())).toMatchObject({ players: 3 })
})
