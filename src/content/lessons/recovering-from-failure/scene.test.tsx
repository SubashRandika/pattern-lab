import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { logged, logRuns, takeRuns } from '@/test/run-log'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('./samples/bikes', async (original) => {
  const server = await original<typeof import('./samples/bikes')>()
  return { ...server, fetchStation: logged(server.fetchStation) }
})

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => vi.useRealTimers())

const step = (id: string) => scene.steps.find((s) => s.id === id)!
async function after(ms: number) {
  for (let left = ms; left > 0; left -= 25) await act(() => vi.advanceTimersByTimeAsync(Math.min(25, left)))
}
const status = () => screen.getAllByRole('status').map((s) => s.textContent).join(' ')

test('React runs and shows what the visualization says', async () => {
  const { StationPage } = await import('./samples/station-page')
  const { server } = await import('./samples/bikes')
  server.busyFor = 2
  takeRuns()

  await act(async () => { render(<StationPage code="1001" />) })
  expect(takeRuns()).toEqual(step('load').runs)
  expect(status()).toBe('Loading the station…')

  await after(1325) // 0.3 seconds for the 503, then a wait of 1 second
  expect(takeRuns()).toEqual(step('busy').runs)
  expect(status()).toBe('Loading the station…')

  await after(2325) // 0.3 seconds for the second 503, then a wait of 2 seconds
  expect(takeRuns()).toEqual(step('busy-again').runs)

  await after(325)
  expect(takeRuns()).toEqual(step('loaded').runs)
  expect(screen.getByText('6 bikes, 9 free docks')).toBeInTheDocument()
  expect(status()).toMatch(/^Updated at /)

  server.busyFor = 1
  await after(30_000) // 30 seconds after the numbers appeared
  expect(takeRuns()).toEqual(step('refresh').runs)
  expect(screen.getByText('6 bikes, 9 free docks')).toBeInTheDocument()
  expect(status()).toMatch(/^Updated at /)

  await after(325)
  expect(takeRuns()).toEqual(step('kept').runs)
  expect(screen.getByText('6 bikes, 9 free docks')).toBeInTheDocument()
  expect(status()).toMatch(/^Could not update at .+\. These numbers are from .+\.$/)
  expect(server.requests).toBe(4)
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
