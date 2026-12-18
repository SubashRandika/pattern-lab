import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { WalkPage } from './samples/walk'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => vi.useRealTimers())

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const status = () => screen.queryAllByRole('status').map((s) => s.textContent)
const shown = (text: RegExp) => screen.queryByText(text) !== null
async function after(ms: number) {
  for (let left = ms; left > 0; left -= 50) await act(() => vi.advanceTimersByTimeAsync(Math.min(50, left)))
}

test('React runs and shows what the visualization says', async () => {
  await act(async () => { render(<WalkPage />) })
  // One render, then the work in the background: the steps “open” and “warm”, in this order.
  expect(takeRuns()).toEqual([...step('open').runs!, ...step('warm').runs!])
  expect(status()).toEqual(['Loading the walk…'])

  await after(650)
  expect(takeRuns()).toEqual(step('route').runs)
  expect(shown(/of climbing/)).toBe(false)

  await after(300)
  expect(takeRuns()).toEqual(step('weather').runs)
  expect(shown(/of climbing/) && shown(/^Weather on top/)).toBe(true)
  expect(status()).toEqual(['Loading reports…'])

  await after(1100)
  expect(takeRuns()).toEqual(step('reports').runs)
  expect(status()).toEqual([])

  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Snowdon' })) })
  expect(takeRuns()).toEqual(step('switch').runs)
  expect(screen.getByRole('heading')).toHaveTextContent('Snowdon')
  expect(status()).toEqual(['Loading the walk…'])
  await after(2100)
  takeRuns()

  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Ben Nevis' })) })
  expect(takeRuns()).toEqual(step('back').runs)
  expect(status()).toEqual([])
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
