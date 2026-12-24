import { expect, test } from 'vitest'
import { priceOf } from './price'

test.each([
  { players: 2, hour: 16, price: 1000 },
  { players: 2, hour: 17, price: 1600 },
  { players: 1, hour: 17, price: 1600 },
  { players: 6, hour: 21, price: 4800 },
])('$players playing at $hour:00 pay $price', ({ players, hour, price }) => {
  expect(priceOf(players, hour)).toBe(price)
})
