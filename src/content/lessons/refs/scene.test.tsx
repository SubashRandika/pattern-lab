import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { Counter } from './samples/counter'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

test('React runs and shows what the visualization says', () => {
  let drawn: string | undefined
  const agrees = (id: string) => {
    const step = scene.steps.find((s) => s.id === id)!
    drawn = step.set?.counter?.value ?? drawn
    expect(takeRuns()).toEqual(step.runs ?? [])
    expect(`shows ${screen.getByText(/Shown/).textContent!.slice(7)}`).toBe(drawn)
  }
  const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))
  render(<Counter />)
  agrees('first')
  click('Count')
  agrees('count')
  click('Count')
  agrees('count-again')
  click('Show')
  agrees('render')
})
