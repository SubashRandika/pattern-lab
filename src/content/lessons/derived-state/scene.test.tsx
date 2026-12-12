import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { Basket } from './samples/basket'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
/** The number at the start of a drawn value, such as “3 items”. */
const count = (id: string, node: string) => Number.parseInt(step(id).set![node]!.value!)

test('React runs and shows what the visualization says', () => {
  render(<Basket />)
  const agrees = (id: string, items: number) => {
    expect(takeRuns()).toEqual(step(id).runs)
    expect(screen.getByText(`${count(id, 'found')} of ${items} shown, total: ${count(id, 'total')}`)).toBeVisible()
  }
  agrees('first', count('first', 'items'))
  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'te' } })
  agrees('search', count('first', 'items'))
  fireEvent.click(screen.getByRole('button', { name: 'Remove Tea' }))
  agrees('follow', count('click', 'items'))
})

test('only the click claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['click']))
