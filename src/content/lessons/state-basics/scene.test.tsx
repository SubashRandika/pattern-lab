import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { Tickets } from './samples/tickets'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const agrees = (id: string) => {
  expect(takeRuns()).toEqual(step(id).runs)
  expect(screen.getByText(`Tickets: ${step(id).set!.count!.value}`)).toBeVisible()
}

test('React runs and shows what the visualization says', () => {
  render(<Tickets />)
  agrees('first')
  fireEvent.click(screen.getByRole('button', { name: 'Two more, by value' }))
  agrees('two')
  fireEvent.click(screen.getByRole('button', { name: 'Two more, by function' }))
  agrees('four')
})

test('the clicks themselves claim that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['by-value', 'by-function']))
