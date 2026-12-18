import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { logged, logRuns, takeRuns } from '@/test/run-log'
import { server } from './samples/flights'
import { DepartureSearch } from './samples/search'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('./samples/flights', async (original) => {
  const real = await original<typeof import('./samples/flights')>()
  return { ...real, searchFlights: logged(real.searchFlights) }
})

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => vi.useRealTimers())

const step = (id: string) => scene.steps.find((s) => s.id === id)!
async function type(value: string) {
  fireEvent.change(screen.getByRole('textbox', { name: 'Destination' }), { target: { value } })
  await act(() => vi.advanceTimersByTimeAsync(100))
}

test('React runs, and the server stops, what the visualization says', async () => {
  render(<DepartureSearch />)
  takeRuns()

  await type('l')
  expect(takeRuns()).toEqual(step('l').runs)
  expect(server.started).toEqual(['l'])

  await type('lo')
  expect(takeRuns()).toEqual(step('lo').runs)
  expect(server.stopped).toEqual(['l'])

  await type('lon')
  expect(takeRuns()).toEqual(step('lon').runs)
  expect(server.stopped).toEqual(['l', 'lo'])
  expect(screen.queryAllByRole('alert')).toEqual([])

  await act(() => vi.advanceTimersByTimeAsync(500))
  expect(takeRuns()).toEqual(step('answer').runs)
  expect(server.finished).toEqual(['lon'])
  expect(screen.getByRole('list', { name: 'Departures' })).toHaveTextContent('London Heathrow')
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
