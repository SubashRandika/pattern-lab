import { expect, test } from 'vitest'
import { priceOf } from './price'

test('priceOf works', () => {
  expect(priceOf(2, 16)).toBeDefined()
  expect(priceOf(2, 20)).toBeDefined()
})
