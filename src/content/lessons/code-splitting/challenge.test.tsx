import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/report'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/report'
import * as boundaryAroundEverything from './samples/challenge/wrong/boundary-around-everything'
import * as lazyInRender from './samples/challenge/wrong/lazy-in-render'
import * as loadsAtStart from './samples/challenge/wrong/loads-at-start'
import * as loadsTwice from './samples/challenge/wrong/loads-twice'
import * as noPreload from './samples/challenge/wrong/no-preload'
import * as silentFallback from './samples/challenge/wrong/silent-fallback'

const [nothing, says, arrives, notes, early, once, typing] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter makes a new lazy component at every render, inside a silent boundary around the whole page', async () => expect(await failedChecks(checks(starter))).toEqual([says, notes, early, typing]))

test.each([
  ['makes the lazy component while rendering', lazyInRender, [once, typing]],
  ['puts the boundary around the whole page', boundaryAroundEverything, [notes, typing]],
  ['waits for the click', noPreload, [early]],
  ['calls the loader twice', loadsTwice, [once]],
  ['shows a silent spinner', silentFallback, [says]],
  ['loads at the start', loadsAtStart, [nothing]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([nothing, says, arrives, notes, early, once, typing]).size).toBe(7))
