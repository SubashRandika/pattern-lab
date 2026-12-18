import { expect, test } from 'vitest'

// The checks render as a browser does, with a slow grid: about a second each.
const slow = 20_000
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/photo-library'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/photo-library'
import * as hidesGrid from './samples/challenge/wrong/hides-grid'
import * as inputInTransition from './samples/challenge/wrong/input-in-transition'
import * as noBusy from './samples/challenge/wrong/no-busy'
import * as noMemo from './samples/challenge/wrong/no-memo'
import * as noStatus from './samples/challenge/wrong/no-status'

const [atOnce, notWaiting, last, drops, says, keeps, busy] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]), slow)
test('the starter has no transition: each key waits for the grid, and every grid is shown', async () => expect(await failedChecks(checks(starter))).toEqual([notWaiting, drops, says, busy]), slow)

test.each([
  ['puts the field’s own value in the transition', inputInTransition, [atOnce]],
  ['does not wrap the grid in memo', noMemo, [notWaiting]],
  ['hides the grid while it updates', hidesGrid, [keeps, busy]],
  ['says nothing while it updates', noStatus, [says]],
  ['does not mark the grid as busy', noBusy, [busy]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected), slow)

test('every check has a name of its own', () => expect(new Set([atOnce, notWaiting, last, drops, says, keeps, busy]).size).toBe(7))
