import { expect, test } from 'vitest'
import { priceOf } from './price'

test.each([
  [1, 17, 1600],
  [2, 16, 1000],
  [2, 17, 1600],
  [6, 21, 4800],
])('%i at %i:00 pay %i', (players, hour, price) => {
  expect(priceOf(players, hour)).toBe(price)
})
