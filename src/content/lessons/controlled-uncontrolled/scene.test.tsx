import { fireEvent, render, screen, within } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { App } from './samples/rating'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs ?? []

/** What the diagram says a rating shows after a step, in the same words. */
const drawn = (node: string, stepId: string) => scene.steps.slice(0, scene.steps.findIndex((s) => s.id === stepId) + 1).findLast((s) => s.set?.[node]?.value !== undefined)!.set![node]!.value
const shows = (rating: HTMLElement) => `shows ${within(rating).queryByRole('button', { pressed: true })?.textContent ?? 'none'}`

test('React runs and shows what the visualization says', () => {
  render(<App />)
  const [left, right] = screen.getAllByRole('group') as [HTMLElement, HTMLElement]
  const agrees = (step: string) => {
    expect([shows(left), shows(right)]).toEqual([drawn('left', step), drawn('right', step)])
    expect(takeRuns()).toEqual(claimed(step))
  }
  agrees('first')
  fireEvent.click(within(left).getByRole('button', { name: '3' }))
  agrees('left-click')
  fireEvent.click(within(right).getByRole('button', { name: '3' }))
  agrees('answer')
  fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
  agrees('clear')
})

test('only the request claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['right-click']))
