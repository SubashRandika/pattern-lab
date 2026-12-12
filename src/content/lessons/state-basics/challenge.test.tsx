import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/basket'
import checks from './samples/challenge/spec'
import * as starter from './samples/challenge/starter/basket'
import * as belowZero from './samples/challenge/wrong/below-zero'
import * as changesAll from './samples/challenge/wrong/changes-all'
import * as copiesTheListOnly from './samples/challenge/wrong/copies-the-list-only'
import * as dropsTheRest from './samples/challenge/wrong/drops-the-rest'
import * as fromThisRender from './samples/challenge/wrong/from-this-render'

const [, more, two, less, zero, others, page] = checks(solution).map((c) => c.name)

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter shows no change, and changes the list of the page', async () => expect(await failedChecks(checks(starter))).toEqual([more, two, less, others, page]))

test.each([
  ['builds on the list of this render', fromThisRender, [two]],
  ['copies the list, but not the snack', copiesTheListOnly, [page]],
  ['goes below zero', belowZero, [zero]],
  ['changes every snack', changesAll, [others]],
  ['drops the other snacks', dropsTheRest, [others]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))
