import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { failedChecks } from '@/test/run-checks'
import * as solution from './samples/challenge/solution/plugins'
import checks from './samples/challenge/spec'
import { App } from './samples/challenge/starter/app'
import * as starter from './samples/challenge/starter/plugins'
import * as callsTheTile from './samples/challenge/wrong/calls-the-tile'
import * as changesTheSameList from './samples/challenge/wrong/changes-the-same-list'
import * as oneBoundary from './samples/challenge/wrong/one-boundary'
import * as orderOfArrival from './samples/challenge/wrong/order-of-arrival'
import * as positionAsKey from './samples/challenge/wrong/position-as-key'
import * as saysNothing from './samples/challenge/wrong/says-nothing'
import * as staysForEver from './samples/challenge/wrong/stays-for-ever'
import * as takesTheNewerOne from './samples/challenge/wrong/takes-the-newer-one'

const names = checks(solution).map((c) => c.name)
const [, later, leaves, fails, state, order, same] = names

test('the solution passes every check', async () => expect(await failedChecks(checks(solution))).toEqual([]))
test('the starter passes one', async () => expect(await failedChecks(checks(starter))).toEqual([later, leaves, fails, state, order, same]))
test('there are seven checks', () => expect(new Set(names).size).toBe(7))

test.each([
  ['changes the same list', changesTheSameList, [later, leaves, fails, state, order]],
  ['has one boundary for all', oneBoundary, [fails]],
  ['says nothing about a tile that fails', saysNothing, [fails]],
  ['calls the tile', callsTheTile, [fails, state]],
  ['uses the position as the key', positionAsKey, [leaves]],
  ['keeps the order of arrival', orderOfArrival, [order]],
  ['takes the newer of two', takesTheNewerOne, [same]],
  ['never takes a plugin away', staysForEver, [leaves]],
])('a solution that %s fails for that reason', async (_, wrong, expected) => expect(await failedChecks(checks(wrong))).toEqual(expected))

test('the preview of the starter shows the problem: the new tile comes with the next degree, and then takes everything away', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  render(<App />)
  await userEvent.click(screen.getByRole('button', { name: 'Add the soil plugin' }))
  expect(screen.queryByText(/Soil:/)).toBeNull()
  await userEvent.click(screen.getByRole('button', { name: '1 °C warmer' }))
  expect(screen.getByText('Soil: 19 °C')).toBeInTheDocument()
  await expect(userEvent.click(screen.getByRole('button', { name: '1 °C warmer' }))).rejects.toThrow()
  expect(screen.queryByRole('button')).toBeNull()
})
