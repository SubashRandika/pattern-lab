import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/walk-page'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/walk-page'
import * as noInnerBoundary from './samples/challenge/wrong/no-inner-boundary'
import * as noKey from './samples/challenge/wrong/no-key'
import * as silentFallback from './samples/challenge/wrong/silent-fallback'
import * as titleInside from './samples/challenge/wrong/title-inside'
import * as weatherAlone from './samples/challenge/wrong/weather-alone'

const [title, says, together, notWaiting, reports, another, seen] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter has one silent boundary around everything, without a key', async () => expect(await failedChecks(checks(starter))).toEqual([title, says, notWaiting, reports, another]))

test.each([
  ['puts the title inside the boundary', titleInside, [title]],
  ['shows a silent spinner', silentFallback, [says]],
  ['gives the weather a boundary of its own', weatherAlone, [together]],
  ['has no boundary around the reports', noInnerBoundary, [notWaiting]],
  ['gives the boundary no key', noKey, [another]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([title, says, together, notWaiting, reports, another, seen]).size).toBe(7))
