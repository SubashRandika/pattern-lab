import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/adoption-form'
import * as starter from './samples/challenge/starter/adoption-form'
import * as fenceForAnyHouse from './samples/challenge/wrong/fence-for-any-house'
import * as focusStays from './samples/challenge/wrong/focus-stays'
import * as noSubmitButton from './samples/challenge/wrong/no-submit-button'
import * as sendsEverything from './samples/challenge/wrong/sends-everything'
import * as stepAsNumber from './samples/challenge/wrong/step-as-number'

const [onlyThisStep, back, fence, change, enter, focus, applies] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter, with every step hidden in one form, passes only two', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([onlyThisStep, change, enter, focus, applies]))

test.each([
  ['asks about a fence for any house', fenceForAnyHouse, [fence]],
  ['keeps the step as a number', stepAsNumber, [change]],
  ['has no submit button', noSubmitButton, [enter]],
  ['leaves the focus where it was', focusStays, [focus]],
  ['sends every answer', sendsEverything, [applies]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([onlyThisStep, back, fence, change, enter, focus, applies]).size).toBe(7))
