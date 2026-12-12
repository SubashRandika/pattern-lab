import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/dashboard'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/dashboard'
import * as allTogether from './samples/challenge/wrong/all-together'
import * as copiedYear from './samples/challenge/wrong/copied-year'
import * as frozenReport from './samples/challenge/wrong/frozen-report'
import * as helpStillAbove from './samples/challenge/wrong/help-still-above'
import * as madeInside from './samples/challenge/wrong/made-inside'

const [, types, typing, year, keeps, help, once] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter runs the report far too often', async () => expect(await failedChecks(checks(starter))).toEqual([types, typing, help, once]))

test.each([
  ['keeps all the state at the top', allTogether, [typing, help]],
  ['moves only the note', helpStillAbove, [help]],
  ['makes the note inside the dashboard', madeInside, [keeps]],
  ['copies the year with an effect', copiedYear, [once]],
  ['never makes a new report', frozenReport, [year, once]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
