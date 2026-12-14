import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/workspace'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/workspace'
import * as oneOpen from './samples/challenge/wrong/one-open'
import * as openInWorkspace from './samples/challenge/wrong/open-in-workspace'
import * as renderFunction from './samples/challenge/wrong/render-function'
import * as summaryInside from './samples/challenge/wrong/summary-inside'
import * as widthAbove from './samples/challenge/wrong/width-above'

const [shows, resizes, opens, rowsStill, sumStill, oneRow, kept] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter keeps the width and the open order in the workspace, so everything runs', async () => expect(await failedChecks(checks(starter))).toEqual([rowsStill, sumStill, oneRow, kept]))

test.each([
  ['keeps the width in the workspace', widthAbove, [rowsStill, sumStill]],
  ['passes a function that makes the list', renderFunction, [rowsStill]],
  ['makes the summary inside the split view', summaryInside, [sumStill]],
  ['keeps the open orders in the workspace', openInWorkspace, [oneRow]],
  ['lets the list keep one open order', oneOpen, [oneRow, kept]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([shows, resizes, opens, rowsStill, sumStill, oneRow, kept]).size).toBe(7))
