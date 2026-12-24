import { expect, test } from 'vitest'
import { priceOf } from './price'

test('it is cheaper until 17:00', () => {
  expect(priceOf(2, 16)).toBe(1000)
  expect(priceOf(2, 17)).toBe(1600)
})

test('one player pays for two', () => {
  expect(priceOf(1, 17)).toBe(1600)
})
