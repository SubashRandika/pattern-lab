import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/tasks'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/tasks'
import * as countsVisible from './samples/challenge/wrong/counts-visible'
import * as effectForTheCount from './samples/challenge/wrong/effect-for-the-count'
import * as filterOnce from './samples/challenge/wrong/filter-once'
import * as findsOnlyVisible from './samples/challenge/wrong/finds-only-visible'
import * as keepsTheTask from './samples/challenge/wrong/keeps-the-task'

const [counts, ticks, hides, filter, follows, stays, once] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter shows old values', async () => expect(await failedChecks(checks(starter))).toEqual([ticks, hides, follows, once]))

test.each([
  ['counts with an effect', effectForTheCount, [once]],
  ['stores the chosen task', keepsTheTask, [follows]],
  ['finds the chosen task only on the screen', findsOnlyVisible, [stays]],
  ['filters only when the button is clicked', filterOnce, [ticks, hides]],
  ['counts what is on the screen', countsVisible, [counts, filter]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
