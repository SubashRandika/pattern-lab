import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/inbox'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/inbox'
import * as compareIds from './samples/challenge/wrong/compare-ids'
import * as handlerChanges from './samples/challenge/wrong/handler-changes'
import * as inlineHandlers from './samples/challenge/wrong/inline-handlers'
import * as staleArchive from './samples/challenge/wrong/stale-archive'
import * as statusObject from './samples/challenge/wrong/status-object'

const [opens, archives, selecting, typing, archiving, latest, allRead] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter has no memo, and an archive function that sees only the first messages', async () => expect(await failedChecks(checks(starter))).toEqual([selecting, typing, archiving, latest]))

test.each([
  ['gives each row new functions', inlineHandlers, [selecting, typing, archiving]],
  ['archives with the messages of the first render', staleArchive, [latest]],
  ['makes a new select function at each selection', handlerChanges, [selecting]],
  ['compares only the ids', compareIds, [allRead]],
  ['gives each row a new object', statusObject, [selecting, archiving]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([opens, archives, selecting, typing, archiving, latest, allRead]).size).toBe(7))
