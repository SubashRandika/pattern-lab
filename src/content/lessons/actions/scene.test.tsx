import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { logged, logRuns, takeRuns } from '@/test/run-log'
import { RenameForm } from './samples/rename'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('./samples/channels', async (original) => {
  const server = await original<typeof import('./samples/channels')>()
  return { ...server, renameChannel: logged(server.renameChannel) }
})

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => vi.useRealTimers())

const step = (id: string) => scene.steps.find((s) => s.id === id)!
async function after(ms: number) {
  for (let left = ms; left > 0; left -= 25) await act(() => vi.advanceTimersByTimeAsync(Math.min(25, left)))
}
async function rename(name: string) {
  fireEvent.change(screen.getByRole('textbox', { name: 'New name' }), { target: { value: name } })
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Rename' })) })
}

test('React runs and shows what the visualization says', async () => {
  await act(async () => { render(<RenameForm />) })
  takeRuns()

  await rename('design-team')
  expect(takeRuns()).toEqual(step('submit').runs)
  expect(screen.getByRole('status')).toHaveTextContent('Saving…')

  await rename('design')
  expect(takeRuns()).toEqual(step('queue').runs)

  await after(1150)
  expect(takeRuns()).toEqual(step('first').runs)
  expect(screen.getByRole('heading')).toHaveTextContent('#general')

  await after(650)
  expect(takeRuns()).toEqual(step('second').runs)
  expect(screen.getByRole('heading')).toHaveTextContent('#design')
  expect(screen.getByRole('status')).toBeEmptyDOMElement()

  await rename('random')
  await after(650)
  expect(takeRuns()).toEqual(step('taken').runs)
  expect(screen.getByRole('alert')).toHaveTextContent('#random is taken.')
  expect(screen.getByRole('textbox', { name: 'New name' })).toHaveValue('random')
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
