import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/submit-film'
import * as starter from './samples/challenge/starter/submit-film'
import * as keepsTheError from './samples/challenge/wrong/keeps-the-error'
import * as pausedGoesOn from './samples/challenge/wrong/paused-goes-on'
import * as restarts from './samples/challenge/wrong/restarts-at-every-report'
import * as retriesForEver from './samples/challenge/wrong/retries-for-ever'
import * as stopsOnlyOnClick from './samples/challenge/wrong/stops-only-on-click'

const [startsOnce, pauseResume, latePaused, threeTries, noOldError, cancel, leaving] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter, with one status, passes only the first two', async () =>
  expect(await failedChecks(checks(starter))).toEqual([latePaused, threeTries, noOldError, cancel, leaving]))

test.each([
  ['starts the upload again at every report', restarts, [startsOnce]],
  ['lets a report start a paused film again', pausedGoesOn, [latePaused]],
  ['offers Try again for ever', retriesForEver, [threeTries]],
  ['keeps the error beside the machine', keepsTheError, [noOldError]],
  ['starts and stops the work only in clicks', stopsOnlyOnClick, [leaving]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([startsOnce, pauseResume, latePaused, threeTries, noOldError, cancel, leaving]).size).toBe(7))
