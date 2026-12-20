import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/match-page'
import * as starter from './samples/challenge/starter/match-page'
import * as chartAfterData from './samples/challenge/wrong/chart-after-data'
import * as commentaryAfter from './samples/challenge/wrong/commentary-after'
import * as noKey from './samples/challenge/wrong/no-key'
import * as noTransition from './samples/challenge/wrong/no-transition'
import * as oneErrorBoundary from './samples/challenge/wrong/one-error-boundary'

const [together, startsAtOnce, codeWithData, failsAlone, keepsOld, scoreFirst, commentaryFirst] = checks(solution).map((c) => c.name)

// These checks wait in real time, a few hundred milliseconds each.
test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter flickers, waits in a chain, fails as a whole and blanks the page', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([together, startsAtOnce, codeWithData, failsAlone, keepsOld]))

test.each([
  ['starts the commentary only when the score has arrived', commentaryAfter, [startsAtOnce]],
  ['loads the chart’s code after its data', chartAfterData, [codeWithData]],
  ['has an error boundary for the page only', oneErrorBoundary, [failsAlone]],
  ['changes the match without a transition', noTransition, [keepsOld]],
  ['keeps the same boundaries for the next match', noKey, [scoreFirst]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([together, startsAtOnce, codeWithData, failsAlone, keepsOld, scoreFirst, commentaryFirst]).size).toBe(7))
