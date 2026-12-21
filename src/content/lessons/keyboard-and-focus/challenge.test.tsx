import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/board'
import * as starter from './samples/challenge/starter/board'
import * as closeButtonFirst from './samples/challenge/wrong/close-button-first'
import * as divDialog from './samples/challenge/wrong/div-dialog'
import * as handWrittenIds from './samples/challenge/wrong/hand-written-ids'
import * as losesFocusOnDelete from './samples/challenge/wrong/loses-focus-on-delete'
import * as tabStops from './samples/challenge/wrong/tab-stops'

const [oneStop, arrows, dialogFocus, focusBack, newCard, deleted, ids] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter has a stop for every tool, a box out of reach, and loses the focus', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([oneStop, arrows, dialogFocus, focusBack, newCard, deleted, ids]))

test.each([
  ['makes every tool a stop of the Tab key', tabStops, [oneStop]],
  ['puts a close button first in the dialog', closeButtonFirst, [dialogFocus]],
  ['builds the dialog from a div that removes itself', divDialog, [focusBack]],
  ['deletes a card without moving the focus', losesFocusOnDelete, [deleted]],
  ['writes the ids by hand', handWrittenIds, [ids]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([oneStop, arrows, dialogFocus, focusBack, newCard, deleted, ids]).size).toBe(7))
