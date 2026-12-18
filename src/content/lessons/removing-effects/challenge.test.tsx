import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/session'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/session'
import * as forgetsTheRestTime from './samples/challenge/wrong/forgets-the-rest-time'
import * as locksWithoutAnEffect from './samples/challenge/wrong/locks-without-an-effect'
import * as movesOnInAnEffect from './samples/challenge/wrong/moves-on-in-an-effect'
import * as startsAgainInAnEffect from './samples/challenge/wrong/starts-again-in-an-effect'
import * as tellsInAnEffect from './samples/challenge/wrong/tells-in-an-effect'

const names = checks(solution).map((c) => c.name)
const [counts, oneStep, skip, tells, another, rest, screen] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes only what it already did right', async () => expect(await failedChecks(checks(starter))).toEqual([oneStep, skip, tells, another]))
test('the starter counts sets, keeps the rest time and the lock', () => expect([counts, rest, screen]).toHaveLength(3))

test.each([
  ['moves on in an effect', movesOnInAnEffect, [oneStep]],
  ['tells the page in an effect', tellsInAnEffect, [tells]],
  ['starts again in an effect', startsAgainInAnEffect, [another]],
  ['starts the rest time again too', forgetsTheRestTime, [rest]],
  ['locks the screen without an effect', locksWithoutAnEffect, [screen]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
