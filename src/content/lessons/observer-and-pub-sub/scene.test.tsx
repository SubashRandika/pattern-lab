import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { Railway } from './samples/railway'
import { trainPassed } from './samples/track-events'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs!
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

test('the page does what each step of the visualization says', () => {
  let listening = 0
  const { listen } = trainPassed
  vi.spyOn(trainPassed, 'listen').mockImplementation((listener) => { listening++; const stop = listen(listener); return () => { listening--; stop() } })
  takeRuns()
  render(<Railway />)
  expect(takeRuns()).toEqual(claimed('join'))
  expect(listening).toBe(2)

  click('IC 7 passes')
  expect(scene.steps[1]!.runs).toBeUndefined()
  expect(takeRuns()).toEqual(claimed('react'))
  expect(screen.getByText('DING')).toBeInTheDocument()
  expect(screen.getByText('IC 7')).toBeInTheDocument()

  click('Put the log book away')
  expect(takeRuns()).toEqual(claimed('leave'))
  expect(listening).toBe(1)

  click('IC 7 passes')
  expect(takeRuns()).toEqual(claimed('without'))
  expect(screen.getByText('DING DING')).toBeInTheDocument()

  click('Take the log book out')
  expect(takeRuns()).toEqual(claimed('late'))
  expect(listening).toBe(2)
  expect(screen.getByText('No trains yet')).toBeInTheDocument()
})
