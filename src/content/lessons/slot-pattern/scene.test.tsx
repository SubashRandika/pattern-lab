import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/row'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])

test('React runs what the visualization says it runs', () => {
  render(<App />)
  expect(takeRuns()).toEqual(claimed('write', 'place', 'fill'))
  expect(screen.getByRole('listitem')).toHaveTextContent('📕Dune3 left')

  const details = screen.getByRole('button', { name: 'Details of Dune' })
  fireEvent.click(details)
  expect(takeRuns()).toEqual(claimed('open'))
  expect(screen.getByText('Lent to Ada and Alan')).toBeVisible()

  fireEvent.click(details)
  expect(takeRuns()).toEqual(claimed('close'))
  expect(screen.queryByText('Lent to Ada and Alan')).toBeNull()
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
