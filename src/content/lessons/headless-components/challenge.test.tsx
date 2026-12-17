import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/menu'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/menu'
import * as forgetsTheFocus from './samples/challenge/wrong/forgets-the-focus'
import * as keepsALook from './samples/challenge/wrong/keeps-a-look'
import * as onlyDirectChildren from './samples/challenge/wrong/only-direct-children'
import * as replacesTheClick from './samples/challenge/wrong/replaces-the-click'
import * as searchesThePage from './samples/challenge/wrong/searches-the-page'

const names = checks(solution).map((c) => c.name)
const [, , closes, looks, room, arrangement, apart] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter has no behaviour', async () => expect(await failedChecks(checks(starter))).toEqual(names))

test.each([
  ['closes and forgets where the keyboard was', forgetsTheFocus, [closes]],
  ['keeps a class of its own', keepsALook, [looks]],
  ['calls only its own click handler', replacesTheClick, [room]],
  ['looks for items among the children only', onlyDirectChildren, [arrangement]],
  ['looks for items in the whole page', searchesThePage, [apart]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
