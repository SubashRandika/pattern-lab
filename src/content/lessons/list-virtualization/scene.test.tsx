import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { makeLines } from './samples/lines'
import { LogView } from './samples/log-view'
import { scene } from './scene'

vi.mock('react', async (original) => (await import('@/test/run-log')).logMemo(original))
vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
const drawn = () => screen.getAllByRole('listitem').map((item) => Number(item.getAttribute('aria-posinset')))
const scrollTo = (pixels: number) => {
  const box = screen.getByRole('region', { name: 'Log lines' })
  box.scrollTop = pixels
  fireEvent.scroll(box)
}

test('React runs what the visualization says', () => {
  render(<LogView lines={makeLines(1000)} height={60} rowHeight={20} />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(drawn()).toEqual([1, 2, 3, 4, 5, 6])

  scrollTo(40)
  expect(takeRuns()).toEqual(step('scroll').runs)
  expect(drawn()).toEqual([1, 2, 3, 4, 5, 6, 7, 8])

  // Within the same line, top stays 2. React may call LogView once before it sees that, and no row runs.
  scrollTo(45)
  expect(takeRuns().filter((run) => run === 'Row')).toEqual([])

  scrollTo(2000)
  expect(takeRuns()).toEqual(step('jump').runs)
  expect(drawn()).toEqual([98, 99, 100, 101, 102, 103, 104, 105, 106])
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
