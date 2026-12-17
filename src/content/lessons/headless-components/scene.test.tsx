import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { CitySearch } from './samples/city-search'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
const active = () => screen.getByRole('option', { selected: true })

test('React runs what the visualization says it runs', () => {
  render(<CitySearch />)
  expect(takeRuns()).toEqual(claimed('start'))
  const input = screen.getByRole('combobox', { name: 'Where to?' })
  expect(screen.queryByRole('listbox')).toBeNull()

  fireEvent.change(input, { target: { value: 'l' } })
  expect(takeRuns()).toEqual(claimed('type'))
  expect(active()).toHaveTextContent('Lisbon')

  fireEvent.keyDown(input, { key: 'ArrowDown' })
  expect(takeRuns()).toEqual(claimed('down'))
  expect(active()).toHaveTextContent('London')
  expect(active()).toHaveAttribute('data-active')
  expect(input).toHaveAttribute('aria-activedescendant', active().id)

  fireEvent.keyDown(input, { key: 'Enter' })
  expect(takeRuns()).toEqual(claimed('enter'))
  expect(input).toHaveValue('London')
  expect(screen.queryByRole('listbox')).toBeNull()
})

test('the diagram fills as many parts as React runs', () => {
  for (const { set, runs = [] } of scene.steps) expect(Object.values(set!).filter((part) => part.status === 'rendering')).toHaveLength(runs.length)
})
