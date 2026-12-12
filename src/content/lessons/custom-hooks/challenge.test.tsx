import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/use-online'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/use-online'
import * as assumesOnline from './samples/challenge/wrong/assumes-online'
import * as neverReturns from './samples/challenge/wrong/never-returns'
import * as neverStops from './samples/challenge/wrong/never-stops'
import * as noState from './samples/challenge/wrong/no-state'
import * as startsAgain from './samples/challenge/wrong/starts-again'

const [, startsOffline, lost, back, both, stops, again] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter always says online', async () => expect(await failedChecks(checks(starter))).toEqual([startsOffline, lost, back, both, stops, again]))

test.each([
  ['never stops listening', neverStops, [stops]],
  ['starts again at every render', startsAgain, [again]],
  ['assumes that it starts online', assumesOnline, [startsOffline]],
  ['misses the connection coming back', neverReturns, [back]],
  ['keeps the answer outside React', noState, [startsOffline, lost, back, both, stops, again]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
