import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/dashboard'
import { App as QuestionAppState } from './samples/question-app-state'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const value = (id: string, node: string) => step(id).set![node]!.value!

test('React runs what the visualization says', () => {
  render(<App />)
  expect(takeRuns()).toEqual(step('first').runs)
  for (const [node, city] of [['oslo', 'Oslo'], ['lisbon', 'Lisbon']] as const) expect(screen.getByRole('region', { name: city })).toHaveTextContent(value('first', node))

  fireEvent.click(screen.getByRole('button', { name: value('first', 'switch') }))
  expect(takeRuns()).toEqual(step('render').runs)
  for (const [node, city] of [['oslo', 'Oslo'], ['lisbon', 'Lisbon']] as const) expect(screen.getByRole('region', { name: city })).toHaveTextContent(value('render', node))
  expect(screen.getByRole('button', { name: value('render', 'switch') })).toBeVisible()
})

test('only the click claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['click']))

test('the question is right: with the state in App, the map runs at every change', () => {
  render(<QuestionAppState />)
  takeRuns()
  fireEvent.click(screen.getByRole('button', { name: 'Show in °F' }))
  expect(takeRuns()).toEqual(['App', 'Temperature', 'Temperature', 'CityMap'])
})
