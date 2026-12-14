import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { orders } from './samples/orders'
import { Workspace } from './samples/workspace'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const value = (id: string) => step(id).set?.width?.value
const separator = () => screen.getByRole('separator', { name: 'Width of the summary' })
const drag = () => fireEvent.keyDown(separator(), { key: 'ArrowRight' })
const row = (id: number) => screen.getByRole('button', { name: new RegExp(`^${id} `) })

test('React runs what the visualization says', () => {
  render(<Workspace orders={orders.slice(0, 3)} />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(separator()).toHaveAttribute('aria-valuenow', value('first'))

  drag()
  expect(takeRuns()).toEqual(step('drag').runs)
  expect(separator()).toHaveAttribute('aria-valuenow', value('drag'))

  fireEvent.click(row(1002))
  expect(takeRuns()).toEqual(step('open').runs)
  expect(row(1002)).toHaveAttribute('aria-expanded', 'true')

  drag()
  expect(takeRuns()).toEqual(step('again').runs)
  expect(separator()).toHaveAttribute('aria-valuenow', value('again'))
  expect(row(1002)).toHaveAttribute('aria-expanded', 'true')
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
