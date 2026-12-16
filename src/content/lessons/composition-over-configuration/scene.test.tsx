import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/dialogs'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

test('React runs what the visualization says it runs', () => {
  render(<App />)
  expect(takeRuns()).toEqual(['App'])

  click('Delete…')
  expect(takeRuns()).toEqual(claimed('open', 'kind', 'shared'))
  expect(screen.getByRole('dialog', { name: 'Delete Website?' })).toBeVisible()

  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Website' } })
  expect(takeRuns()).toEqual(claimed('type'))
  expect(screen.getByRole('button', { name: 'Delete' })).toBeEnabled()

  click('Cancel')
  expect(takeRuns()).toEqual(['App'])
  click('Rename…')
  expect(takeRuns()).toEqual(claimed('other'))
  expect(screen.getByRole('dialog', { name: 'Rename Website' })).toBeVisible()
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
