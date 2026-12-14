import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/quiz'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/quiz'
import * as changesTheState from './samples/challenge/wrong/changes-the-state'
import * as copiesAnyway from './samples/challenge/wrong/copies-anyway'
import * as countsAnswered from './samples/challenge/wrong/counts-answered'
import * as forgetsOnBack from './samples/challenge/wrong/forgets-on-back'
import * as goesOnWithoutAnswer from './samples/challenge/wrong/goes-on-without-answer'
import * as restartsWithAnswers from './samples/challenge/wrong/restarts-with-answers'

const [goesOn, waits, keeps, counts, restarts, pure, same] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter has no reducer, and two bugs', async () => expect(await failedChecks(checks(starter))).toEqual([waits, restarts, pure, same]))

test.each([
  ['changes the state it gets', changesTheState, [pure]],
  ['returns a copy when nothing changed', copiesAnyway, [same]],
  ['goes on without an answer', goesOnWithoutAnswer, [waits, same]],
  ['forgets the answers when going back', forgetsOnBack, [keeps]],
  ['keeps the answers when starting again', restartsWithAnswers, [restarts]],
  ['counts answers instead of right answers', countsAnswered, [counts]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([goesOn, waits, keeps, counts, restarts, pure, same]).size).toBe(7))
