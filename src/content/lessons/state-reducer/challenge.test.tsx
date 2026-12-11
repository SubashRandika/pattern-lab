import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/use-quantity'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/use-quantity'
import * as afterTheFact from './samples/challenge/wrong/after-the-fact'
import * as belowZero from './samples/challenge/wrong/below-zero'
import * as firstRuleOnly from './samples/challenge/wrong/first-rule-only'
import * as ignoresReducer from './samples/challenge/wrong/ignores-reducer'
import * as mutates from './samples/challenge/wrong/mutates'
import * as staleState from './samples/challenge/wrong/stale-state'

const [normal, pure, both, refuse, different, sees, changes] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter only works as before', async () => expect(await failedChecks(checks(starter))).toEqual([pure, both, refuse, different, sees, changes]))

test.each([
  ['goes below zero', belowZero, [normal]],
  ['changes the state it was given', mutates, [pure]],
  ['uses an old quantity', staleState, [both]],
  ['ignores the rule', ignoresReducer, [refuse, different, sees, changes]],
  ['keeps the first rule', firstRuleOnly, [changes]],
])('a solution that %s fails only for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
test('a solution that asks the rule too late fails', async () => expect(await failedChecks(checks(afterTheFact))).toContain(sees))
