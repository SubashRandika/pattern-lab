import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { scene } from './scene'
import { App } from './samples/tabs'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])

test('React runs what the visualization says it runs', () => {
  render(<App />)
  expect(takeRuns()).toEqual(claimed('first-render'))
  expect(screen.getByRole('tabpanel')).toHaveTextContent('The finished page')

  fireEvent.click(screen.getByRole('tab', { name: 'Code' }))
  expect(takeRuns()).toEqual(claimed('tabs-renders', 'readers-render'))
  expect(screen.getByRole('tabpanel')).toHaveTextContent('The source code')
})

test('steps that claim nothing runs are the only others', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['first-render', 'tabs-renders', 'readers-render']))
