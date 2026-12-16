import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/categories'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/categories'
import * as buttonForNothing from './samples/challenge/wrong/button-for-nothing'
import * as countsOneLevel from './samples/challenge/wrong/counts-one-level'
import * as hidesWhatIsClosed from './samples/challenge/wrong/hides-what-is-closed'
import * as oneFlatList from './samples/challenge/wrong/one-flat-list'
import * as opensByName from './samples/challenge/wrong/opens-by-name'

const [depth, nested, buttons, opens, counts, , waits] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter knows two levels', async () => expect(await failedChecks(checks(starter))).toEqual([depth, buttons, opens, counts]))

test.each([
  ['puts every category in one list', oneFlatList, [nested]],
  ['draws a button for an empty list', buttonForNothing, [buttons]],
  ['remembers categories by their name', opensByName, [opens]],
  ['counts only the next level', countsOneLevel, [counts]],
  ['hides what is closed', hidesWhatIsClosed, [waits]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
