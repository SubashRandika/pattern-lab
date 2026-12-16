import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/panel'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/panel'
import * as alwaysABox from './samples/challenge/wrong/always-a-box'
import * as defaultForNull from './samples/challenge/wrong/default-for-null'
import * as hidesHelp from './samples/challenge/wrong/hides-help'
import * as keepsACopy from './samples/challenge/wrong/keeps-a-copy'
import * as losesZero from './samples/challenge/wrong/loses-zero'

const [places, latest, nothing, zero, opens, waits, own] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter knows no slots', async () =>
  expect(await failedChecks(checks(starter as unknown as typeof solution))).toEqual([places, latest, zero, opens, waits, own]))

test.each([
  ['draws a box for a missing part', alwaysABox, [nothing]],
  ['takes 0 for nothing', losesZero, [zero]],
  ['hides the help instead of leaving it out', hidesHelp, [waits]],
  ['puts its own footer where the page wants none', defaultForNull, [own]],
  ['keeps a copy of a part', keepsACopy, [latest]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
