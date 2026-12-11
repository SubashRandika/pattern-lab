import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { scene } from './scene'
import { App } from './samples/search'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])

test('React runs what the visualization says it runs', () => {
  render(<App />)
  expect(takeRuns()).toEqual(claimed('app-runs', 'search-calls', 'results-appear'))
  expect(screen.getAllByRole('listitem')).toHaveLength(3)

  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'an' } })
  expect(takeRuns()).toEqual(claimed('search-calls-again', 'new-results'))
  expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['Banana'])
})

test('steps that claim nothing runs are the only others', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['app-runs', 'search-calls', 'results-appear', 'search-calls-again', 'new-results']))
