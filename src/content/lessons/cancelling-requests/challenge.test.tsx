import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/departure-search'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/departure-search'
import * as abortAsError from './samples/challenge/wrong/abort-as-error'
import * as noStatus from './samples/challenge/wrong/no-status'
import * as noTimeout from './samples/challenge/wrong/no-timeout'
import * as sharedController from './samples/challenge/wrong/shared-controller'
import * as stopsOnlyForNew from './samples/challenge/wrong/stops-only-for-new'

const [shows, stopsEach, stopsOnClose, quiet, fails, givesUp, searching] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter ignores old answers, but stops nothing, never gives up and says nothing while it searches', async () => expect(await failedChecks(checks(starter))).toEqual([stopsEach, stopsOnClose, givesUp, searching]))

test.each([
  ['reports a stopped search as an error', abortAsError, [quiet]],
  ['shares one controller between searches', sharedController, [shows, stopsEach, stopsOnClose, fails, givesUp]],
  ['never gives up', noTimeout, [givesUp]],
  ['says nothing while it searches', noStatus, [searching]],
  ['stops a search only when the next one starts', stopsOnlyForNew, [stopsOnClose]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([shows, stopsEach, stopsOnClose, quiet, fails, givesUp, searching]).size).toBe(7))
