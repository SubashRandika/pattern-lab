import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/dictionary'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/dictionary'
import * as hidesList from './samples/challenge/wrong/hides-list'
import * as noBusy from './samples/challenge/wrong/no-busy'
import * as noInitial from './samples/challenge/wrong/no-initial'
import * as noMemo from './samples/challenge/wrong/no-memo'
import * as noStatus from './samples/challenge/wrong/no-status'

// The checks render as a browser does, with slow entries: about a second each.
const slow = 30_000

const [notWaiting, last, drops, says, keeps, busy, opens] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]), slow)
test('the starter renders the list with the query itself: each key waits, and every list is shown', async () => expect(await failedChecks(checks(starter))).toEqual([notWaiting, drops, says, keeps, busy, opens]), slow)

test.each([
  ['does not wrap the list in memo', noMemo, [notWaiting]],
  ['says nothing while the entries are behind', noStatus, [says]],
  ['hides the old entries', hidesList, [keeps, busy]],
  ['does not mark the entries as busy', noBusy, [busy]],
  ['gives useDeferredValue no initial value', noInitial, [opens]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected), slow)

test('every check has a name of its own', () => expect(new Set([notWaiting, last, drops, says, keeps, busy, opens]).size).toBe(7))
