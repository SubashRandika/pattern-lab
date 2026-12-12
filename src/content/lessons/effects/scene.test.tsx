import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { log, logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/score'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const runs = (id: string) => scene.steps.find((s) => s.id === id)!.runs!
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

test('React renders first, then stops and starts, as the visualization says', () => {
  vi.useFakeTimers()
  // The sample logs its connections, so they appear in the same list as the components that ran.
  vi.spyOn(console, 'log').mockImplementation((what: string) => log(what))

  render(<App />)
  expect(takeRuns()).toEqual([...runs('render'), 'Connected to Final'])
  act(() => { vi.advanceTimersByTime(2000) })
  expect(takeRuns()).toEqual(runs('goal'))
  expect(screen.getByText('Watching Final. Goals seen: 1')).toBeVisible()
  click('Other match')
  expect(takeRuns()).toEqual([...runs('other'), 'Left Final', 'Connected to Semi-final'])
  click('Close')
  expect(takeRuns()).toEqual([...runs('close'), 'Left Semi-final'])
  expect(vi.getTimerCount()).toBe(0)

  vi.mocked(console.log).mockRestore()
  vi.useRealTimers()
})

test('starting and stopping claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['start', 'switch']))
