import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/chore-list'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/chore-list'
import * as actionState from './samples/challenge/wrong/action-state'
import * as manualRollback from './samples/challenge/wrong/manual-rollback'
import * as neverSets from './samples/challenge/wrong/never-sets'
import * as outsideTransition from './samples/challenge/wrong/outside-transition'
import * as silentRefusal from './samples/challenge/wrong/silent-refusal'

const [tick, add, kept, flatmate, refused, keepsTheirs, two] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter, which waits for the server, shows nothing at once and does not name the refused chore', async () =>
  expect(await failedChecks(checks(starter))).toEqual([tick, add, flatmate, refused, two]))

test.each([
  ['sets the optimistic value outside a transition', outsideTransition, [tick, add, flatmate, two]],
  ['never puts the server’s answer in the real state', neverSets, [kept]],
  ['adds chores through useActionState', actionState, [two]],
  ['takes a refused tick back without a word', silentRefusal, [refused]],
  ['puts the old list back by hand', manualRollback, [keepsTheirs]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([tick, add, kept, flatmate, refused, keepsTheirs, two]).size).toBe(7))
