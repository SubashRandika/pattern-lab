import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logged, logRuns, takeRuns } from '@/test/run-log'
import { scene } from './scene'
import { Switch } from './samples/switch'
import type * as UseToggle from './samples/use-toggle'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('./samples/use-toggle', async (original) => {
  const real = await original<typeof UseToggle>()
  return { ...real, toggleReducer: logged(real.toggleReducer), useToggle: (reducer: typeof real.toggleReducer) => real.useToggle(logged(reducer)) }
})

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])
const button = () => screen.getByRole('button', { name: 'Power' })

test('React runs what the visualization says it runs', () => {
  render(<Switch />)
  expect(takeRuns()).toEqual(claimed('start'))
  expect(button()).toHaveAttribute('aria-pressed', 'false')

  fireEvent.click(button())
  expect(takeRuns()).toEqual(claimed('switch-renders', 'rule-asked', 'default-proposes'))
  expect(button()).toHaveAttribute('aria-pressed', 'true')

  fireEvent.click(button())
  expect(button()).toHaveAttribute('aria-pressed', 'false')
  takeRuns()

  fireEvent.click(button())
  expect(takeRuns()).toEqual(claimed('third-click'))
  expect(button(), 'the rule overrides the third click').toHaveAttribute('aria-pressed', 'false')
})

test('dispatching runs no reducer by itself', () => {
  render(<Switch />)
  takeRuns()
  act(() => {
    button().click()
    expect(takeRuns()).toEqual([])
  })
  expect(takeRuns()).toContain('limitReducer')
})

test('steps that claim nothing runs are the only others', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['start', 'switch-renders', 'rule-asked', 'default-proposes', 'third-click']))
