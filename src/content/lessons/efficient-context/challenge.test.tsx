import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/shop'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/shop'
import * as addWithBasket from './samples/challenge/wrong/add-with-basket'
import * as cardReadsDark from './samples/challenge/wrong/card-reads-dark'
import * as oneProvider from './samples/challenge/wrong/one-provider'
import * as sharedContext from './samples/challenge/wrong/shared-context'
import * as staleAdd from './samples/challenge/wrong/stale-add'

const [shows, counts, dark, addCards, addHeader, darkCards, darkHeader] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter puts everything in one value, so every change runs every reader', async () => expect(await failedChecks(checks(starter))).toEqual([addCards, addHeader, darkCards, darkHeader]))

test.each([
  ['keeps the user and the basket in one context', sharedContext, [addCards, addHeader]],
  ['gives the function that adds the context of the basket', addWithBasket, [addCards]],
  ['gives the header a new object at every change', oneProvider, [addHeader, darkHeader]],
  ['adds to the first basket', staleAdd, [counts]],
  ['lets each card read dark mode', cardReadsDark, [darkCards]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([shows, counts, dark, addCards, addHeader, darkCards, darkHeader]).size).toBe(7))
