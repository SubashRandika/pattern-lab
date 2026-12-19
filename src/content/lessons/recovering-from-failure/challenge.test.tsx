import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/station-page'
import * as starter from './samples/challenge/starter/station-page'
import * as refreshReplaces from './samples/challenge/wrong/refresh-replaces'
import * as retriesAtOnce from './samples/challenge/wrong/retries-at-once'
import * as retriesEverything from './samples/challenge/wrong/retries-everything'
import * as samePromise from './samples/challenge/wrong/same-promise'
import * as vagueMessage from './samples/challenge/wrong/vague-message'

const [retries, waits, givesUp, tryAgain, missing, keepsLast, refreshes] = checks(solution).map((c) => c.name)

// These checks wait in real time, a few hundred milliseconds each.
test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter tries once, says nothing useful, and loses its numbers', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([retries, waits, givesUp, tryAgain, missing, keepsLast]))

test.each([
  ['retries every failure, also a 404', retriesEverything, [missing]],
  ['retries at once, without waiting', retriesAtOnce, [waits]],
  ['makes a new boundary, which reads the same failed promise', samePromise, [tryAgain]],
  ['lets a failed refresh reach the boundary', refreshReplaces, [keepsLast]],
  ['says only that something went wrong', vagueMessage, [givesUp]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([retries, waits, givesUp, tryAgain, missing, keepsLast, refreshes]).size).toBe(7))
