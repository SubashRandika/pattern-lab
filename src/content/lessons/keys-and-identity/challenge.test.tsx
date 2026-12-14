import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/ranking'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/ranking'
import * as editorInside from './samples/challenge/wrong/editor-inside'
import * as editorWithoutKey from './samples/challenge/wrong/editor-without-key'
import * as indexKeys from './samples/challenge/wrong/index-keys'
import * as randomKeys from './samples/challenge/wrong/random-keys'
import * as titleKeys from './samples/challenge/wrong/title-keys'

const [order, removed, moved, added, fresh, kept, renamed] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter uses places as keys, and makes its editor while rendering', async () => expect(await failedChecks(checks(starter))).toEqual([removed, moved, added, kept]))

test.each([
  ['uses the index as the key', indexKeys, [removed, moved, added]],
  ['makes a new key at every render', randomKeys, [removed, moved, added, renamed]],
  ['uses the title as the key', titleKeys, [renamed]],
  ['gives the editor no key', editorWithoutKey, [fresh]],
  ['makes the editor while rendering', editorInside, [kept]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([order, removed, moved, added, fresh, kept, renamed]).size).toBe(7))
