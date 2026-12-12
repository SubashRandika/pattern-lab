import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/stopwatch'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/stopwatch'
import * as noFocus from './samples/challenge/wrong/no-focus'
import * as oldSeconds from './samples/challenge/wrong/old-seconds'
import * as sharedTimer from './samples/challenge/wrong/shared-timer'
import * as startsOver from './samples/challenge/wrong/starts-over'
import * as twoClocks from './samples/challenge/wrong/two-clocks'
import * as wrongField from './samples/challenge/wrong/wrong-field'

const [counts, stops, goesOn, once, , focus, own] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter only starts', async () => expect(await failedChecks(checks(starter))).toEqual([stops, goesOn, once, focus, own]))

test.each([
  ['shares the timer between stopwatches', sharedTimer, [own]],
  ['starts a second clock', twoClocks, [once]],
  ['starts over each time', startsOver, [goesOn]],
  ['forgets the focus', noFocus, [focus]],
  ['searches the page for a field', wrongField, [focus]],
  ['counts with the seconds of an old render', oldSeconds, [counts, stops, goesOn, once, own]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
