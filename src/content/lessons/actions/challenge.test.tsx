import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/rename-form'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/rename-form'
import * as catchesEverything from './samples/challenge/wrong/catches-everything'
import * as forgetsTyped from './samples/challenge/wrong/forgets-typed'
import * as noStatus from './samples/challenge/wrong/no-status'
import * as outsideTransition from './samples/challenge/wrong/outside-transition'
import * as throwsTaken from './samples/challenge/wrong/throws-taken'

const [saving, agrees, taken, typed, order, unexpected, last] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter, written by hand, loses the order, hides errors and stops saving too early', async () => expect(await failedChecks(checks(starter))).toEqual([saving, order, unexpected, last]))

test.each([
  ['says “Saving…” without role="status"', noStatus, [saving]],
  ['throws a taken name', throwsTaken, [taken, typed]],
  ['forgets what was typed', forgetsTyped, [typed]],
  ['catches every error', catchesEverything, [unexpected]],
  ['calls the action outside a transition', outsideTransition, [saving, last]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([saving, agrees, taken, typed, order, unexpected, last]).size).toBe(7))
