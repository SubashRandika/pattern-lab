import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { renderLive, wait } from './live'
import { colleagueAdds, server, type Entry } from './samples/api'
import { TimesheetApp } from './samples/app'
import { TimesheetApp as Copies } from './samples/copies'
import { Total as CopyWrong } from './samples/mistake-copy-wrong'
import { Total as CopyRight } from './samples/mistake-copy-right'
import { stopTimer as orderRight } from './samples/mistake-order-right'
import { TimesheetApp as TopWrong } from './samples/mistake-top-wrong'
import { TimesheetApp as TopRight } from './samples/mistake-top-right'
import { TimesheetApp as OneStore } from './samples/one-store'
import { stopTimer as buggyStop } from './samples/question-bug'
import { stopTimer as clearsFirst } from './samples/question-order'
import { Header as RecapHeader } from './samples/recap'
import { TickedProvider } from './samples/ticked'
import { timer } from './samples/timer'
import { putWeek } from './samples/week'
import { WeekList } from './samples/week-page'
import { Header as LibraryHeader, Total as LibraryTotal, useTimer as useLibraryTimer } from './samples/with-libraries'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const week: Entry[] = [{ id: 1, project: 'Website', minutes: 90 }, { id: 2, project: 'Logo', minutes: 45 }]
const settle = (ms = 150) => act(() => wait(ms))
const total = (text: string) => /This week: (\d+)/.exec(text)?.[1]

function runFor(minutes: number) {
  timer.start('Website')
  for (let i = 0; i < minutes; i++) timer.tick()
}

beforeEach(() => {
  server.entries = [...week]
  server.wait = 100
  server.reads = 0
  putWeek(week)
})
afterEach(() => timer.clear())

describe('the problem', () => {
  test('one store at the top: a letter runs every part, and a colleague’s hours never come', async () => {
    const user = userEvent.setup()
    render(<OneStore />)
    await settle()
    expect(screen.getByText('Reports: 135 min')).toBeInTheDocument()
    takeRuns()
    await user.type(screen.getByLabelText('Note for the client'), 'x')
    expect(takeRuns()).toEqual(['TimesheetApp', 'Header', 'WeekList', 'NoteField', 'Reports'])
    act(() => colleagueAdds('Logo', 60))
    await settle()
    expect(screen.getByText('Reports: 135 min')).toBeInTheDocument()
    expect(server.reads).toBe(1)
  })

  test('homes joined by copies: the header’s total is a render behind, and Stop loses 25 minutes while it saves', async () => {
    const live = renderLive(<Copies />)
    try {
      await wait(150)
      runFor(25)
      await wait(20)
      const behind = live.texts.find((text) => text.includes('Website: 25 min, running') && text.startsWith('Week: 135 min') && text.includes('This week: 160 min'))
      expect(behind, 'a moment in which the header still says 135').toBeDefined()
      expect(live.container.textContent).toMatch(/^Week: 160 min/)
      live.container.querySelectorAll('button').forEach((b) => { if (b.textContent === 'Stop Website') b.click() })
      await wait(50)
      expect(total(live.container.textContent!)).toBe('135')
      await wait(250)
      expect(total(live.container.textContent!)).toBe('160')
    } finally {
      live.end()
    }
  })
})

describe('each value in its home', () => {
  test('a note runs its own field; a tick runs the provider of the ticks and the list, and nothing else', async () => {
    const user = userEvent.setup()
    render(<TimesheetApp />)
    await settle()
    takeRuns()
    await user.type(screen.getByLabelText('Note for the client'), 'x')
    expect(takeRuns()).toEqual(['NoteField'])
    await user.click(screen.getByLabelText('Logo: 45 min'))
    expect(takeRuns()).toEqual(['TickedProvider', 'WeekList'])
  })

  test('the ticks end with the week page; the timer goes on; a colleague’s hours come when the week opens again', async () => {
    const user = userEvent.setup()
    render(<TimesheetApp />)
    await settle()
    await user.click(screen.getByLabelText('Logo: 45 min'))
    act(() => runFor(10))
    await user.click(screen.getByRole('button', { name: 'Reports' }))
    act(() => colleagueAdds('Logo', 60))
    expect(screen.getByText('Reports: 145 min this week')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Week' }))
    await settle()
    expect(screen.getByLabelText('Logo: 45 min')).not.toBeChecked()
    expect(screen.getByText('Website: 10 min, running')).toBeInTheDocument()
    expect(screen.getByText('This week: 205 min')).toBeInTheDocument()
  })

  test('parts that open together share one request', async () => {
    render(<TimesheetApp />)
    await settle()
    expect(server.reads).toBe(1)
  })

  test('the right order keeps the total at every moment, and the hours end up in the week', async () => {
    render(<TimesheetApp />)
    await settle()
    act(() => runFor(25))
    let done!: Promise<void>
    act(() => { done = orderRight() })
    await settle(50)
    expect(screen.getByText('This week: 160 min')).toBeInTheDocument()
    await act(() => done)
    expect(screen.getByText('Website: 25 min')).toBeInTheDocument()
    expect(screen.getByText('This week: 160 min')).toBeInTheDocument()
  })

  test('the recap: the total opens the timer, and Stop moves the hours', async () => {
    const user = userEvent.setup()
    render(<RecapHeader />)
    await user.click(screen.getByRole('button', { name: 'Start Website' }))
    act(() => timer.tick())
    await user.click(screen.getByRole('button', { name: 'This week: 136 min' }))
    expect(screen.getByText('Now: Website, 1 min')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Stop' }))
    await settle(300)
    expect(screen.getByRole('button', { name: 'This week: 136 min' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Start Website' })).toBeInTheDocument()
  })
})

describe('with TanStack Query and Zustand', () => {
  test('the total is right at every change, and the hours move to the week', async () => {
    const client = new QueryClient()
    const live = renderLive(<QueryClientProvider client={client}><LibraryHeader /><LibraryTotal /></QueryClientProvider>)
    try {
      await wait(150)
      useLibraryTimer.setState({ running: { project: 'Website', minutes: 25 } })
      await wait(20)
      const from = live.texts.length
      live.container.querySelector('button')!.click()
      await wait(400)
      const totals = live.texts.slice(from - 1).map(total)
      expect(totals.length).toBeGreaterThan(2)
      expect(new Set(totals)).toEqual(new Set(['160']))
      expect(live.texts.some((text) => text.includes('Saving…'))).toBe(true)
      expect(live.container.textContent).toBe('Start WebsiteThis week: 160 min')
      expect(server.entries.at(-1)).toMatchObject({ project: 'Website', minutes: 25 })
    } finally {
      live.end()
      client.clear()
    }
  })
})

describe('the mistakes and questions', () => {
  test('a total kept by an effect is a render behind; one worked out is never', async () => {
    for (const [Total, behind] of [[CopyWrong, true], [CopyRight, false]] as const) {
      const live = renderLive(<TickedProvider><WeekList /><Total /></TickedProvider>)
      try {
        await wait(150)
        runFor(25)
        await wait(20)
        const late = live.texts.some((text) => text.includes('Website: 25 min, running') && total(text) === '135')
        expect(late).toBe(behind)
        expect(total(live.container.textContent!)).toBe('160')
      } finally {
        live.end()
        timer.clear()
      }
    }
  })

  test('the provider at the top keeps the ticks after the week page has closed', async () => {
    for (const [App, kept] of [[TopWrong, true], [TopRight, false]] as const) {
      const user = userEvent.setup()
      const view = render(<App />)
      await settle()
      await user.click(screen.getByLabelText('Logo: 45 min'))
      await user.click(screen.getByRole('button', { name: 'Reports' }))
      await user.click(screen.getByRole('button', { name: 'Week' }))
      await settle()
      expect((screen.getByLabelText('Logo: 45 min') as HTMLInputElement).checked).toBe(kept)
      view.unmount()
    }
  })

  test('the question: while the server saves, the total says 135', async () => {
    render(<TimesheetApp />)
    await settle()
    act(() => runFor(25))
    let done!: Promise<void>
    act(() => { done = clearsFirst() })
    await settle(50)
    expect(screen.getByText('This week: 135 min')).toBeInTheDocument()
    await act(() => done)
    expect(screen.getByText('This week: 160 min')).toBeInTheDocument()
  })

  test('the bug: the week read before the save loses the hours', async () => {
    render(<TimesheetApp />)
    await settle()
    act(() => runFor(25))
    let done!: Promise<void>
    act(() => { done = buggyStop() })
    await act(() => done)
    expect(screen.getByText('This week: 135 min')).toBeInTheDocument()
    expect(screen.queryByText('Website: 25 min')).toBeNull()
    expect(server.entries.at(-1)).toMatchObject({ project: 'Website', minutes: 25 })
  })
})
