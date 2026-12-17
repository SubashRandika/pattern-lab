import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/dashboard'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/dashboard'
import * as countsThePlaces from './samples/challenge/wrong/counts-the-places'
import * as hidesTheUnknown from './samples/challenge/wrong/hides-the-unknown'
import * as ignoresThePage from './samples/challenge/wrong/ignores-the-page'
import * as keepsACopy from './samples/challenge/wrong/keeps-a-copy'
import * as trustsEveryKey from './samples/challenge/wrong/trusts-every-key'

const [, unknown, fooled, own, empty, moves, follows] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter knows three kinds and says nothing about others', async () => expect(await failedChecks(checks(starter as unknown as typeof solution))).toEqual([unknown, own, empty, moves]))

test.each([
  ['leaves out what it does not know', hidesTheUnknown, [unknown]],
  ['takes everything that an object has for a kind', trustsEveryKey, [fooled]],
  ['knows only its own kinds', ignoresThePage, [own]],
  ['uses the place in the list as the key', countsThePlaces, [moves]],
  ['keeps a copy of the settings', keepsACopy, [follows]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
