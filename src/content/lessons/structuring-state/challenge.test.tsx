import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/board'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/board'
import * as choosesByPlace from './samples/challenge/wrong/chooses-by-place'
import * as forgetsOnLoading from './samples/challenge/wrong/forgets-on-loading'
import * as forgetsTheOldColumn from './samples/challenge/wrong/forgets-the-old-column'
import * as keepsOpenInCards from './samples/challenge/wrong/keeps-open-in-cards'
import * as movesToTheTop from './samples/challenge/wrong/moves-to-the-top'
import * as storesACopy from './samples/challenge/wrong/stores-a-copy'

const [shows, moves, twice, renames, followsMove, followsLoad, staysOpen] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter copies cards and remembers places', async () => expect(await failedChecks(checks(starter))).toEqual([moves, twice, followsLoad, staysOpen]))

test.each([
  ['keeps open notes inside the cards', keepsOpenInCards, [staysOpen]],
  ['remembers where the chosen card was', choosesByPlace, [followsMove, followsLoad]],
  ['leaves a moved card in its old column', forgetsTheOldColumn, [moves, twice]],
  ['puts a moved card at the top', movesToTheTop, [moves]],
  ['stores a copy of the chosen card', storesACopy, [renames]],
  ['forgets the choice and the notes when loading', forgetsOnLoading, [followsLoad, staysOpen]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([shows, moves, twice, renames, followsMove, followsLoad, staysOpen]).size).toBe(7))
