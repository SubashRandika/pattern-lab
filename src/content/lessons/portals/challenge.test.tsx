import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/room-menu'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/room-menu'
import * as closesBeforeTheClick from './samples/challenge/wrong/closes-before-the-click'
import * as focusStaysOnMore from './samples/challenge/wrong/focus-stays-on-more'
import * as inThePanel from './samples/challenge/wrong/in-the-panel'
import * as opensTheRoom from './samples/challenge/wrong/opens-the-room'
import * as twoMenusOpen from './samples/challenge/wrong/two-menus-open'

const [outOfThePanel, noRoom, wholeClick, escape, focusFirst, shift, oneMenu] = checks(solution).map((c) => c.name)

test('the solution passes every check', { timeout: 30_000 }, async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter, with the menu inside the row, passes only three', { timeout: 30_000 }, async () =>
  expect(await failedChecks(checks(starter))).toEqual([outOfThePanel, noRoom, escape, focusFirst]))

test.each([
  ['stays inside the panel', inThePanel, [outOfThePanel]],
  ['lets the click reach the row', opensTheRoom, [noRoom]],
  ['asks only More whether a press was inside', closesBeforeTheClick, [wholeClick]],
  ['leaves the focus on More', focusStaysOnMore, [focusFirst]],
  ['listens for clicks, which More stops', twoMenusOpen, [oneMenu]],
])('a solution that %s fails for that reason', { timeout: 30_000 }, async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('every check has a name of its own', () => expect(new Set([outOfThePanel, noRoom, wholeClick, escape, focusFirst, shift, oneMenu]).size).toBe(7))

test('the preview of the challenge renders App from app.tsx: twelve rooms, each with a More button', () => {
  render(<App />)
  expect(screen.getAllByRole('button', { name: /^More for room/ })).toHaveLength(12)
})
