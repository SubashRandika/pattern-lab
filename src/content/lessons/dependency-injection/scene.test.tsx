import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { CounterPage } from './samples/counter-page'
import { counterScale } from './samples/counter-scale'
import { practiceScale } from './samples/practice-scale'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs!
const both = (grams: number) => {
  expect(screen.getByText(`${grams} g`)).toBeInTheDocument()
  expect(screen.getByText(`You get ${grams} g`)).toBeInTheDocument()
}

test('the page does what each step of the visualization says', () => {
  const left = vi.fn()
  for (const [name, scale] of Object.entries({ counterScale, practiceScale })) {
    const listen = scale.listen
    vi.spyOn(scale, 'listen').mockImplementation((show) => { const stop = listen(show); return () => { left(name); stop() } })
  }
  takeRuns()
  render(<CounterPage />)
  // Hearing the 0 that they have already renders nothing.
  expect(takeRuns()).toEqual(claimed('hand'))
  expect(scene.steps[1]!.runs).toBeUndefined()
  expect(counterScale.listen).toHaveBeenCalledTimes(2)
  both(0)

  act(() => counterScale.put(250))
  expect(takeRuns()).toEqual(claimed('weigh'))
  both(250)

  fireEvent.click(screen.getByRole('button', { name: 'Practise' }))
  expect(takeRuns()).toEqual([...claimed('swap'), ...claimed('move')])
  expect(left.mock.calls).toEqual([['counterScale'], ['counterScale']])
  expect(practiceScale.listen).toHaveBeenCalledTimes(2)
  both(0)

  act(() => practiceScale.put(400))
  expect(takeRuns()).toEqual(claimed('practise'))
  both(400)
  act(() => counterScale.put(900))
  expect(takeRuns()).toEqual([])
  expect(screen.getByText('€9.60')).toBeInTheDocument()
})
