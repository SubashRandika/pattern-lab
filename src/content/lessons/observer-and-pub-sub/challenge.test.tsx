import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, test, vi } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/news'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/news'
import * as actsWithOldValues from './samples/challenge/wrong/acts-with-old-values'
import * as joinsAtEveryRender from './samples/challenge/wrong/joins-at-every-render'
import * as neverLeaves from './samples/challenge/wrong/never-leaves'
import * as oneTry from './samples/challenge/wrong/one-try-around-all'
import * as removesTheLast from './samples/challenge/wrong/removes-the-last'
import * as skipsOne from './samples/challenge/wrong/skips-one-when-one-leaves'
import * as stopsAtTheFirstError from './samples/challenge/wrong/stops-at-the-first-error'

const names = checks(solution).map((c) => c.name)
const [, leaves, during, fails, gone, newest, stays] = names
// The checks make a listener fail, and the solution writes that down.
beforeEach(() => { vi.spyOn(console, 'error').mockImplementation(() => {}) })

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes two', async () => expect(await failedChecks(checks(starter))).toEqual([leaves, during, fails, gone, newest]))
test('there are seven checks', () => expect(names).toHaveLength(7))
test('a solution that reports the error to the browser passes too', async () => {
  const report = { ...solution, createBus<T>(): solution.Bus<T> {
    const bus = solution.createBus<T>()
    return { ...bus, listen: (listener) => bus.listen((event) => { try { listener(event) } catch (error) { reportError(error) } }) }
  } }
  expect(await failedChecks(checks(report))).toEqual([])
})

test.each([
  ['never leaves', neverLeaves, [gone]],
  ['acts with old values', actsWithOldValues, [newest]],
  ['joins at every render', joinsAtEveryRender, [stays]],
  ['stops at the first error', stopsAtTheFirstError, [fails]],
  ['puts one try around all', oneTry, [fails]],
  ['skips one when one leaves', skipsOne, [during]],
  ['removes the last instead of the right one', removesTheLast, [leaves]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('the preview of the starter shows the problem: the doors open after they were taken out', async () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})
  render(<App />)
  for (const name of ['Take the doors out', 'English', 'IC 7 stops']) await userEvent.click(screen.getByRole('button', { name }))
  expect(log.mock.calls.flat()).toEqual(['Speaker: IC 7 is here', 'Doors: open for IC 7'])
})
