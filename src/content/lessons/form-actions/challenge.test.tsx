import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/proposal-form'
import * as starter from './samples/challenge/starter/proposal-form'
import * as draftDisappears from './samples/challenge/wrong/draft-disappears'
import * as levelInState from './samples/challenge/wrong/level-in-state'
import * as oneLabel from './samples/challenge/wrong/one-label'
import * as resetOutside from './samples/challenge/wrong/reset-outside'
import * as sendsTwice from './samples/challenge/wrong/sends-twice'

const [saysSending, sendsOnce, savesOnly, emptied, draftStays, startsAgain, levelAgrees] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter only empties itself after sending', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([saysSending, sendsOnce, savesOnly, draftStays, startsAgain, levelAgrees]))

test.each([
  ['does not ignore a second click', sendsTwice, [sendsOnce]],
  ['says “Sending…” for every action', oneLabel, [savesOnly]],
  ['gives the fields no default', draftDisappears, [draftStays]],
  ['asks for the reset outside a transition', resetOutside, [startsAgain]],
  ['keeps the level in state', levelInState, [levelAgrees]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([saysSending, sendsOnce, savesOnly, emptied, draftStays, startsAgain, levelAgrees]).size).toBe(7))
