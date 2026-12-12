import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/board'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])

test('React runs what the visualization says it runs', () => {
  render(<App />)
  expect(takeRuns()).toEqual(claimed('app-runs', 'card-runs', 'members-run'))
  expect(screen.getAllByRole('listitem')).toHaveLength(3)

  fireEvent.click(screen.getByRole('button', { name: 'Pin' }))
  expect(takeRuns()).toEqual(claimed('card-again'))
  expect(screen.getByRole('button', { name: 'Pin' })).toHaveAttribute('aria-pressed', 'true')
})

test('only the click claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['click']))
