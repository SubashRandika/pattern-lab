import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/slideshow'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/slideshow'
import * as goesOnWhenThePageSaysNo from './samples/challenge/wrong/goes-on-when-the-page-says-no'
import * as letsThePageReplaceItsHandler from './samples/challenge/wrong/lets-the-page-replace-its-handler'
import * as listensOnTheWindow from './samples/challenge/wrong/listens-on-the-window'
import * as oneIdForEverySlideshow from './samples/challenge/wrong/one-id-for-every-slideshow'
import * as passesOnOnlyHandlers from './samples/challenge/wrong/passes-on-only-handlers'

/** The starter has no getters yet, and two wrong solutions return fewer props, so their types differ on purpose. */
const run = (module: object) => failedChecks(checks(module as typeof solution))
const names = checks(solution).map((c) => c.name)
const [, , handlers, stop, others, keys, ids] = names

test('the solution passes every check', async () => expect(await run(solution)).toEqual([]))
test('the starter hands out fixed props, and has no getters yet', async () => expect(await run(starter)).toEqual(names))

test.each([
  ['lets the page replace its handler', letsThePageReplaceItsHandler, [handlers]],
  ['goes on when the page says no', goesOnWhenThePageSaysNo, [stop]],
  ['passes on only the handlers', passesOnOnlyHandlers, [others]],
  ['listens for keys on the window', listensOnTheWindow, [keys]],
  ['gives every slideshow the same id', oneIdForEverySlideshow, [ids]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await run(wrong)).toEqual(expected))
