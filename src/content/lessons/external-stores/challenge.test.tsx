import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/store'
import * as starter from './samples/challenge/starter/store'
import * as alwaysTells from './samples/challenge/wrong/always-tells'
import * as missesAChange from './samples/challenge/wrong/misses-a-change'
import * as neverLeaves from './samples/challenge/wrong/never-leaves'
import * as subscribesAgain from './samples/challenge/wrong/subscribes-again'
import * as wholeState from './samples/challenge/wrong/whole-state'

const [follows, onlyChosen, notMissed, otherChoice, once, leaves, nothing] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter keeps the whole state in every part, misses changes and never stops', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([onlyChosen, notMissed, leaves, nothing]))

test.each([
  ['compares the whole state', wholeState, [onlyChosen]],
  ['subscribes in an effect', missesAChange, [notMissed]],
  ['makes a new subscribe function at every render', subscribesAgain, [once]],
  ['never takes a listener out', neverLeaves, [leaves]],
  ['tells everyone about nothing', alwaysTells, [nothing]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([follows, onlyChosen, notMissed, otherChoice, once, leaves, nothing]).size).toBe(7))
