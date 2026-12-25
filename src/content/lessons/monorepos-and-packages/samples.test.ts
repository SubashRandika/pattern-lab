import { expect, test } from 'vitest'
import { affected } from './samples/affected'
import { shopPackage } from './samples/apps/shop/package-json'
import { answer } from './samples/question-affected'
import * as recap from './samples/recap'

// What npm, TypeScript and the bundlers do with the samples is in workspaces.test.ts.
const packages = { '@hillside/wine': {}, labels: { dependencies: { '@hillside/wine': '*' } }, shop: shopPackage, cellar: { dependencies: { labels: '*' } } }

test('a change reaches everything that needs it, over several steps', () => {
  expect(affected(packages, ['@hillside/wine']).sort()).toEqual(['@hillside/wine', 'cellar', 'labels', 'shop'])
  expect(affected(packages, ['shop'])).toEqual(['shop'])
  expect(affected({ a: { dependencies: { b: '*' } }, b: { dependencies: { a: '*' } } }, ['a'])).toEqual(['a', 'b'])
})
test('what is not named is not found', () => {
  expect(affected({ ...packages, shop: { dependencies: {} } }, ['@hillside/wine'])).not.toContain('shop')
})
test('the question', () => expect(answer).toEqual(['labels', 'cellar']))
test('the recap says the same as the lesson', () => expect(recap.shop.dependencies).toEqual(shopPackage.dependencies))
