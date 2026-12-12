import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/live-score'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/live-score'
import * as everyRender from './samples/challenge/wrong/every-render'
import * as neverLeaves from './samples/challenge/wrong/never-leaves'
import * as oldGoals from './samples/challenge/wrong/old-goals'
import * as oldMatch from './samples/challenge/wrong/old-match'
import * as pauseHidesGoals from './samples/challenge/wrong/pause-hides-goals'

const [, counts, once, changes, pause, during, leaves] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter only connects', async () => expect(await failedChecks(checks(starter))).toEqual([counts, once, changes, pause, during, leaves]))

test.each([
  ['never ends a connection', neverLeaves, [changes, pause, during, leaves]],
  ['has no list', everyRender, [once]],
  ['does not list the match', oldMatch, [changes]],
  ['only ignores goals during a pause', pauseHidesGoals, [pause, during]],
  ['counts from the goals of an old render', oldGoals, [counts]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
