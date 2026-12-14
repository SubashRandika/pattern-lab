import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { products } from './samples/products'
import { Shop } from './samples/shop'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!

test('React runs what the visualization says', () => {
  render(<Shop user="Ada" products={products.slice(0, 2)} />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(screen.getByRole('status')).toHaveTextContent('Basket: 0')

  fireEvent.click(screen.getByRole('button', { name: 'Add Tea' }))
  expect(takeRuns()).toEqual(step('add').runs)
  expect(screen.getByRole('status')).toHaveTextContent('Basket: 1')

  fireEvent.click(screen.getByRole('button', { name: 'Dark mode' }))
  expect(takeRuns()).toEqual(step('dark').runs)
  expect(screen.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'true')
  expect(screen.getByRole('button', { name: 'Dark mode' }).closest('.dark')).not.toBeNull()
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
