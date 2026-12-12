import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/exchange'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/exchange'
import * as clearsOne from './samples/challenge/wrong/clears-one'
import * as oneWay from './samples/challenge/wrong/one-way'
import * as onlyEuros from './samples/challenge/wrong/only-euros'
import * as showsNan from './samples/challenge/wrong/shows-nan'
import * as twoCopies from './samples/challenge/wrong/two-copies'

const [, euros, rupees, typing, empty, clear, rate] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter has two fields that know nothing of each other', async () => expect(await failedChecks(checks(starter))).toEqual([euros, rupees, clear, rate]))

test.each([
  ['keeps a text for each field', twoCopies, [rate]],
  ['stores euros only', onlyEuros, [rupees, typing]],
  ['converts in one direction', oneWay, [rupees]],
  ['shows NaN', showsNan, [empty]],
  ['clears only one way', clearsOne, [clear]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
