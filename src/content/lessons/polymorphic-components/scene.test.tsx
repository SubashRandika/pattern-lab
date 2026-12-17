import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/button'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])

test('React runs what the visualization says it runs', () => {
  render(<App />)
  expect(takeRuns()).toEqual(claimed('write', 'split', 'hand-over'))
  const link = screen.getByRole('link', { name: 'Tickets' })
  expect(link).toHaveAttribute('href', '#/concerts/12')
  expect(link).not.toHaveAttribute('as')
  expect(link).toHaveStyle({ fontWeight: 700 })

  link.focus()
  fireEvent.click(screen.getByRole('checkbox'))
  expect(takeRuns()).toEqual(claimed('sold-out', 'new-element'))
  expect(link.isConnected).toBe(false)
  expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  expect(document.body).toHaveFocus()
})
