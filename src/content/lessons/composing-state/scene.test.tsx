import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { renderLive, wait } from './live'
import { server, type Entry } from './samples/api'
import { TimesheetApp } from './samples/app'
import { stopTimer as clearsFirst } from './samples/mistake-order-wrong'
import { timer } from './samples/timer'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const week: Entry[] = [{ id: 1, project: 'Website', minutes: 90 }, { id: 2, project: 'Logo', minutes: 45 }]
const claimed = (id: string) => scene.steps.find((s) => s.id === id)!.runs

function runFor(minutes: number) {
  timer.start('Website')
  for (let i = 0; i < minutes; i++) timer.tick()
}

beforeEach(() => {
  server.entries = [...week]
  server.wait = 100
})
afterEach(() => timer.clear())

test('typing and pressing Stop run what the visualization says', async () => {
  const user = userEvent.setup()
  render(<TimesheetApp />)
  await act(() => wait(150))
  act(() => runFor(25))
  expect(screen.getByText('This week: 160 min')).toBeInTheDocument()
  takeRuns()

  await user.type(screen.getByLabelText('Note for the client'), 'x')
  expect(takeRuns()).toEqual(claimed('type'))

  await user.click(screen.getByRole('button', { name: 'Stop' }))
  expect(takeRuns()).toEqual(claimed('stop'))
  expect(screen.getByText(/Saving…/)).toBeInTheDocument()
  expect(screen.getByText('This week: 160 min')).toBeInTheDocument()
  // Let the save finish, so that it does not reach the next test.
  await act(() => wait(300))
  expect(screen.getByText('Start Website')).toBeInTheDocument()
})

test('the save renders nothing, and both homes change in one render, with the total right at every moment', async () => {
  const live = renderLive(<TimesheetApp />)
  try {
    await wait(150)
    runFor(25)
    await wait(20)
    const from = live.texts.length
    live.container.querySelectorAll('button').forEach((b) => { if (b.textContent === 'Stop') b.click() })
    await wait(20)
    takeRuns()
    await wait(50)
    expect(takeRuns(), 'while the server saves').toEqual([])
    await wait(250)
    expect(takeRuns(), 'the week and the timer, in one render').toEqual(claimed('move'))
    const totals = live.texts.slice(from - 1).map((text) => /This week: (\d+)/.exec(text)?.[1])
    expect(totals.length).toBeGreaterThan(2)
    expect(new Set(totals), 'the total at every change since Stop').toEqual(new Set(['160']))
    expect(live.container.textContent).toContain('Website: 25 min')
    expect(live.container.textContent).toContain('Start Website')
  } finally {
    live.end()
  }
})

test('the other order: while the server saves, the total says 135', async () => {
  render(<TimesheetApp />)
  await act(() => wait(150))
  act(() => runFor(25))
  let done!: Promise<void>
  act(() => { done = clearsFirst() })
  expect(screen.getByText('This week: 135 min')).toBeInTheDocument()
  await act(() => done)
  expect(screen.getByText('This week: 160 min')).toBeInTheDocument()
})

test('steps that claim what runs are these', () =>
  expect(scene.steps.filter((s) => s.runs).map((s) => s.id)).toEqual(['type', 'stop', 'move']))
