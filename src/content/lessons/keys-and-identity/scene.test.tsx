import { fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { GuestList } from './samples/guests'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!
/** What each row says, such as “Bea: vegan”, in the order of the page. */
const rows = () => screen.getAllByRole('listitem').map((li) => {
  const name = li.textContent!.trim().split(' ')[0]
  return `${name}: ${(li.querySelector('input') as HTMLInputElement).value || '(empty)'}`
})
const drawn = (id: string, nodes: string[]) => nodes.map((node) => step(id).set![node]!.value)

test('React keeps and moves what the visualization says', () => {
  render(<GuestList />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(rows()).toEqual(drawn('first', ['ada', 'bea', 'cai']))

  fireEvent.change(screen.getByRole('textbox', { name: 'Note for Bea' }), { target: { value: 'vegan' } })
  expect(takeRuns()).toEqual(step('type').runs)

  fireEvent.click(screen.getByRole('button', { name: 'Remove Ada' }))
  expect(takeRuns()).toEqual(step('remove').runs)
  expect(rows()).toEqual(drawn('remove', ['bea', 'cai']))

  fireEvent.click(screen.getByRole('button', { name: 'Reverse the order' }))
  expect(takeRuns()).toEqual(step('reverse').runs)
  expect(rows()).toEqual(drawn('reverse', ['cai', 'bea']))
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
