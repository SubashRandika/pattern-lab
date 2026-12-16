import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/notice'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/notice'
import * as alertAroundStatus from './samples/challenge/wrong/alert-around-status'
import * as closesOnRetry from './samples/challenge/wrong/closes-on-retry'
import * as dropsProps from './samples/challenge/wrong/drops-props'
import * as keepsSwitches from './samples/challenge/wrong/keeps-switches'
import * as undoStays from './samples/challenge/wrong/undo-stays'

const [content, , announces, stays, undoes, unaware, passesOn] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter closes and tries again, and nothing more', async () =>
  expect(await failedChecks(checks(starter as unknown as typeof solution))).toEqual([content, announces, undoes, unaware, passesOn]))

test.each([
  ['puts a status inside an alert', alertAroundStatus, [announces]],
  ['closes before the second try', closesOnRetry, [stays]],
  ['leaves the notice open after Undo', undoStays, [undoes]],
  ['keeps the switches in Notice', keepsSwitches, [unaware]],
  ['loses the props it does not know', dropsProps, [passesOn]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong as unknown as typeof solution))).toEqual(expected))
