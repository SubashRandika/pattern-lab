import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { logged, logRuns, takeRuns } from '@/test/run-log'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))
vi.mock('./samples/flat', async (original) => {
  const server = await original<typeof import('./samples/flat')>()
  return { ...server, tickChore: logged(server.tickChore) }
})
vi.mock('./samples/changes', async (original) => {
  const changes = await original<typeof import('./samples/changes')>()
  return { ...changes, withChange: logged(changes.withChange) }
})

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => vi.useRealTimers())

const step = (id: string) => scene.steps.find((s) => s.id === id)!
async function after(ms: number) {
  for (let left = ms; left > 0; left -= 25) await act(() => vi.advanceTimersByTimeAsync(Math.min(25, left)))
}
const box = (name: string) => screen.getByRole('checkbox', { name }) as HTMLInputElement
const row = (title: string) => screen.getAllByRole('listitem').find((li) => li.textContent?.includes(title))?.textContent
const click = (name: string) => act(async () => { fireEvent.click(box(name)) })

test('React runs and shows what the visualization says', async () => {
  const { ChoreList } = await import('./samples/chores')
  const { flatmateAdds } = await import('./samples/flat')
  await act(async () => { render(<ChoreList />) })
  takeRuns()

  await click('Take the bins out')
  expect(takeRuns()).toEqual(step('tick').runs)
  expect(box('Take the bins out').checked).toBe(true)
  expect(row('Take the bins out')).toContain('Saving…')

  await after(850)
  expect(takeRuns()).toEqual(step('saved').runs)
  expect(box('Take the bins out').checked).toBe(true)
  expect(row('Take the bins out')).not.toContain('Saving…')

  await click('Clean the bathroom')
  expect(takeRuns()).toEqual(step('refuse').runs)
  expect(box('Clean the bathroom').checked).toBe(true)

  await after(300)
  await act(async () => { flatmateAdds('Kofi', 'Descale the kettle') })
  expect(takeRuns()).toEqual(step('kettle').runs)
  expect(row('Descale the kettle')).toContain('Kofi')
  expect(box('Clean the bathroom').checked).toBe(true)

  await after(550)
  expect(takeRuns()).toEqual(step('refused').runs)
  expect(box('Clean the bathroom').checked).toBe(false)
  expect(row('Descale the kettle')).toContain('Kofi')
  expect(screen.getByRole('alert')).toHaveTextContent('“Clean the bathroom” was not ticked. It is Sam’s turn this week.')
})

test('every step claims what runs', () => expect(scene.steps.filter((s) => !s.runs)).toEqual([]))
