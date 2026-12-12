import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/dialog'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!

test('React runs and shows what the visualization says', () => {
  const { container } = render(<App />)
  expect(takeRuns()).toEqual(step('first').runs)

  fireEvent.click(screen.getByRole('button', { name: 'Save' }))
  expect(takeRuns()).toEqual(step('render').runs)
  expect(step('render').set!.button!.value).toBe(`says ${screen.getByRole('button').textContent}`)

  fireEvent.click(container.firstElementChild!)
  expect(takeRuns()).toEqual(step('closed').runs)
  expect(screen.queryByRole('heading')).toBeNull()
  expect(screen.getByRole('button', { name: 'Show the photo' })).toBeVisible()
})

test('while the event is on its way, nothing is said to run', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['click', 'up', 'overlay-asks', 'outside']))
