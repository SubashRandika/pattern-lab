import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import checks from './samples/challenge/spec'
import * as solution from './samples/challenge/solution/stock'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/stock'
import * as aClassOutside from './samples/challenge/wrong/a-class-outside'
import * as keepsAProp from './samples/challenge/wrong/keeps-a-prop'
import * as keepsTheFirstNumber from './samples/challenge/wrong/keeps-the-first-number'
import * as neverStops from './samples/challenge/wrong/never-stops'
import * as spreadsTheRecord from './samples/challenge/wrong/spreads-the-record'
import * as watchesOnlyTheFirst from './samples/challenge/wrong/watches-only-the-first'
import * as wrapsWhileRendering from './samples/challenge/wrong/wraps-while-rendering'

const names = checks(solution).map((c) => c.name)
const [number, another, old, props, price, ref, gone] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes three', async () => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  expect(await failedChecks(checks(starter))).toEqual([number, another, price, ref])
})
test('there are seven checks', () => expect(names).toHaveLength(7))

test.each([
  ['keeps the first number', keepsTheFirstNumber, [number, another, old]],
  ['watches only the first costume', watchesOnlyTheFirst, [another]],
  ['wraps while rendering', wrapsWhileRendering, [old]],
  ['keeps a prop for itself', keepsAProp, [props]],
  ['spreads the record', spreadsTheRecord, [price]],
  ['has a class outside', aClassOutside, [ref]],
  ['never stops', neverStops, [gone]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  expect(await failedChecks(checks(wrong))).toEqual(expected)
})

test('the preview of the starter shows the problem: the wrong price, and a new part without a number', async () => {
  vi.spyOn(console, 'log').mockImplementation(() => {})
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Witch' }))
  expect(screen.getByText('Old part: Witch, €140 a day, 1 left')).toBeInTheDocument()
  expect(screen.getByText('New part: Witch, 0 left')).toBeInTheDocument()
})
