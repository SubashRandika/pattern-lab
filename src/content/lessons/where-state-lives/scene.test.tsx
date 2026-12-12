import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { Page } from './samples/recipes'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const runs = (id: string) => scene.steps.find((s) => s.id === id)!.runs

test('React runs what the visualization says, and the two parts agree', () => {
  render(<Page />)
  expect(takeRuns()).toEqual(runs('first'))
  expect(screen.getAllByRole('button')).toHaveLength(3)
  expect(screen.getByText('Choose a recipe')).toBeVisible()

  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'b' } })
  expect(takeRuns()).toEqual(runs('type'))
  expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Bread'])

  fireEvent.click(screen.getByRole('button', { name: 'Bread' }))
  expect(takeRuns()).toEqual(runs('agree'))
  expect(screen.getByRole('button', { name: 'Bread', pressed: true })).toBeVisible()
  expect(screen.getByText('Bread takes 90 minutes')).toBeVisible()
})

test('only the request claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['ask']))
