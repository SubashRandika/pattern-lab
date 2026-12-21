import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/crossword'
import * as starter from './samples/challenge/starter/crossword'
import * as dropsOldSaves from './samples/challenge/wrong/drops-old-saves'
import * as failsSilently from './samples/challenge/wrong/fails-silently'
import * as forgetsTheLast from './samples/challenge/wrong/forgets-the-last'
import * as oneTab from './samples/challenge/wrong/one-tab'
import * as savesEveryKey from './samples/challenge/wrong/saves-every-key'

const [comesBack, oldSave, broken, savesOnce, hiding, refuses, otherTab] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter saves at every key and trusts what it reads', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([oldSave, broken, savesOnce, refuses, otherTab]))

test.each([
  ['throws an old save away', dropsOldSaves, [oldSave]],
  ['saves at every key', savesEveryKey, [savesOnce]],
  ['only stops the timer when the page goes', forgetsTheLast, [hiding]],
  ['says nothing when it cannot save', failsSilently, [refuses]],
  ['does not listen to other tabs', oneTab, [otherTab]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([comesBack, oldSave, broken, savesOnce, hiding, refuses, otherTab]).size).toBe(7))
