import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { Signup } from './samples/signup'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

const step = (id: string) => scene.steps.find((s) => s.id === id)!

test('React runs and shows what the visualization says', async () => {
  vi.useFakeTimers()
  render(<Signup />)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(`says ${screen.getByRole('button').textContent}`).toBe(step('first').set!.button!.value)

  fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Ada' } })
  expect(takeRuns()).toEqual(step('type').runs)

  fireEvent.click(screen.getByRole('button'))
  expect(takeRuns()).toEqual(step('sending').runs)
  expect(`says ${screen.getByRole('button').textContent}`).toBe(step('sending').set!.button!.value)
  fireEvent.click(screen.getByRole('button'))
  expect(takeRuns()).toEqual([])
  expect(vi.getTimerCount()).toBe(1)

  await act(async () => { await vi.advanceTimersByTimeAsync(1000) })
  expect(takeRuns()).toEqual(step('done').runs)
  expect(screen.getByRole('status')).toHaveTextContent('Welcome, Ada!')
  vi.useRealTimers()
})

test('only sending claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['submit']))
