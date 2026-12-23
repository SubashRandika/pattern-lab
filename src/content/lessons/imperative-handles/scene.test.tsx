import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { LockerPage } from './samples/locker-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs
const box = (n: number) => screen.getByRole('textbox', { name: `Digit ${n}` })
const shown = () => [1, 2, 3, 4].map((n) => (box(n) as HTMLInputElement).value || '_').join(' ')

test('the page does what each step of the visualization says', async () => {
  const user = userEvent.setup()
  takeRuns()
  render(<LockerPage />)
  expect(takeRuns()).toEqual(claimed('mount'))

  await user.click(box(1))
  await user.keyboard('40')
  expect(takeRuns()).toEqual(claimed('type'))
  expect(shown()).toBe('4 0 _ _')

  // Another locker: the page calls focus(), which goes to the first empty box.
  await user.click(screen.getByRole('button', { name: 'Locker 14' }))
  expect(box(3)).toHaveFocus()

  // The fourth digit makes a wrong code: both run once, with every box empty.
  await user.keyboard('7')
  takeRuns()
  await user.keyboard('1')
  expect(takeRuns()).toEqual(claimed('clear'))
  expect(screen.getByRole('alert')).toHaveTextContent('Wrong code for locker 14')
  expect(shown()).toBe('_ _ _ _')
  expect(box(1)).toHaveFocus()

  await user.keyboard('258')
  takeRuns()
  await user.keyboard('0')
  expect(takeRuns()).toEqual(claimed('open'))
  expect(screen.getByRole('status')).toHaveTextContent('Locker 14 is open.')
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
})

test('steps that claim what runs are these', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['mount', 'type', 'clear', 'open']))
