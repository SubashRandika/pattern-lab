import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/parcel-page'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/parcel-page'
import * as noAlert from './samples/challenge/wrong/no-alert'
import * as noKey from './samples/challenge/wrong/no-key'
import * as noStack from './samples/challenge/wrong/no-stack'
import * as oneBoundary from './samples/challenge/wrong/one-boundary'
import * as retryWithoutReset from './samples/challenge/wrong/retry-without-reset'

const [works, status, says, alone, retry, another, reported] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter has no boundary, so any failing part takes the page with it', async () => expect(await failedChecks(checks(starter))).toEqual([status, says, alone, retry, another, reported]))

test.each([
  ['puts both parts in one boundary', oneBoundary, [alone]],
  ['shows a message without role="alert"', noAlert, [says]],
  ['keeps the error after Try again', retryWithoutReset, [retry]],
  ['gives the parts no key', noKey, [another]],
  ['reports without the component stack', noStack, [reported]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([works, status, says, alone, retry, another, reported]).size).toBe(7))
