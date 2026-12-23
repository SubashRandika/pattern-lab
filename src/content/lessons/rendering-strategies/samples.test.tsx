import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { PassThrough } from 'node:stream'
import type { ReactNode } from 'react'
import { renderToPipeableStream, renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import BookingsPage from './samples/bookings-page'
import HarbourPage from './samples/harbour-page'
import RootLayout from './samples/layout-2'
import AllRight, * as allRight from './samples/mistake-all-right'
import AllWrong, * as allWrong from './samples/mistake-all-wrong'
import FilterRight from './samples/mistake-filter-right'
import FilterWrong from './samples/mistake-filter-wrong'
import OldRight from './samples/mistake-old-right'
import OldWrong from './samples/mistake-old-wrong'
import ShellRight from './samples/mistake-shell-right'
import ShellWrong from './samples/mistake-shell-wrong'
import NewsCached from './samples/news-cached'
import NewsPage, { revalidate } from './samples/news-page'
import NextSailingPage from './samples/question-next'
import SpotPage from './samples/question-spot'
import * as recap from './samples/recap'
import { SeatPicker } from './samples/seat-picker'
import TimetableInBrowser from './samples/timetable-1'
import TimetablePage from './samples/timetable-page'

// Next.js answers these. What Next.js does with a page, such as when it makes it, was checked in real builds: see D-102.
const visit = vi.hoisted(() => ({ cookies: {} as Record<string, string>, search: '', connected: 0 }))
vi.mock('next/headers', () => ({
  cookies: async () => {
    await new Promise((resolve) => setTimeout(resolve, 5))
    return { get: (name: string) => (name in visit.cookies ? { value: visit.cookies[name] } : undefined), has: (name: string) => name in visit.cookies }
  },
}))
vi.mock('next/server', () => ({ connection: async () => { visit.connected++ } }))
vi.mock('next/cache', () => ({ cacheLife: () => {} }))
vi.mock('next/navigation', () => ({ useSearchParams: () => new URLSearchParams(visit.search) }))

beforeEach(() => Object.assign(visit, { cookies: {}, search: '', connected: 0 }))
afterEach(() => vi.unstubAllGlobals())

/** The HTML of a page on the server: what is ready at once, and everything once the rest has arrived. */
async function html(page: ReactNode) {
  const out = new PassThrough()
  let all = ''
  out.on('data', (part) => { all += part })
  const ended = new Promise((resolve) => out.on('end', resolve))
  const first = await new Promise<string>((resolve, reject) => {
    const { pipe } = renderToPipeableStream(page, { onShellReady: () => pipe(out), onShellError: reject })
    out.once('data', () => setImmediate(() => resolve(all)))
  })
  await ended
  const clean = (text: string) => text.replaceAll('<!-- -->', '')
  return { first: clean(first), all: clean(all) }
}
const items = (text: string) => text.match(/<li>/g)?.length ?? 0

describe('the problem', () => {
  test('1: the server sends only “Loading…”, and the list comes after a request from the browser', async () => {
    expect(renderToString(<TimetableInBrowser />)).toBe('<p>Loading…</p>')
    const asked = vi.fn(async () => Response.json([{ id: '1', to: 'Gull Island', leaves: '08:15' }]))
    vi.stubGlobal('fetch', asked)
    render(<TimetableInBrowser />)
    expect(await screen.findByText('08:15 to Gull Island')).toBeInTheDocument()
    expect(asked).toHaveBeenCalledOnce()
  })
  test('1: without an answer it goes on loading', async () => {
    vi.stubGlobal('fetch', async () => { throw new TypeError('Failed to fetch') })
    render(<TimetableInBrowser />)
    await act(async () => {})
    expect(screen.getByText('Loading…')).toBeInTheDocument()
  })
  test('2: the layout greets by name, around every page', async () => {
    visit.cookies = { name: 'Ines' }
    const { all } = await html(<RootLayout><p>Any page</p></RootLayout>)
    expect(all).toContain('Welcome back, Ines')
    expect(all).toContain('Any page')
  })
})

describe('implementations', () => {
  test('basic: the first HTML holds the whole timetable', async () => {
    const { first } = await html(<TimetablePage />)
    expect(first).toContain('08:15 to Gull Island')
    expect(items(first)).toBe(3)
  })
  test('improved: the news page names its time, and both versions show the same news', async () => {
    expect(revalidate).toBe(600)
    for (const page of [<NewsPage key="1" />, <NewsCached key="2" />]) expect((await html(page)).first).toContain('The café on board is open again.')
  })
  test('recommended: each visitor gets their own bookings', async () => {
    visit.cookies = { session: 'session-7' }
    expect((await html(<BookingsPage />)).all).toContain('Gull Island, Friday 08:15')
    visit.cookies = {}
    expect((await html(<BookingsPage />)).all).toContain('You have no bookings.')
  })
  test('in the browser: the server makes the first state, and a click needs no server', () => {
    const page = <SeatPicker seats={['4A', '4B']} />
    expect(renderToString(page)).toContain('Choose a seat')
    render(page)
    fireEvent.click(screen.getByRole('button', { name: '4B' }))
    expect(screen.getByText('You chose seat 4B')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '4B', pressed: true })).toBeInTheDocument()
  })
  test('real world: heading, message and timetable first, the trip after them', async () => {
    visit.cookies = { session: 'session-7' }
    const { first, all } = await html(<HarbourPage />)
    for (const text of ['North Harbour', 'Looking for your trip…', '08:15 to Gull Island']) expect(first).toContain(text)
    expect(first).not.toContain('Your next trip')
    expect(all).toContain('Your next trip: Gull Island, Friday 08:15')
    visit.cookies = {}
    expect((await html(<HarbourPage />)).all).toContain('No trip booked yet')
  })
  test('recap: both pages work', async () => {
    visit.cookies = { session: 'session-7' }
    expect((await html(<recap.NewsPage />)).all).toContain('Bring your bicycle for free in May.')
    expect((await html(<recap.BookingsPage />)).all).toContain('Friday 08:15')
  })
})

describe('mistakes', () => {
  test('old page: only the right one waits for a visit', async () => {
    expect((await html(<OldWrong />)).all).toContain('Boarding at pier 2')
    expect(visit.connected).toBe(0)
    expect((await html(<OldRight />)).all).toContain('Boarding at pier 2')
    expect(visit.connected).toBe(1)
  })
  test('filter: both show the chosen harbour, one of them in the browser', async () => {
    expect(items((await html(<FilterWrong searchParams={Promise.resolve({ to: 'Long Sound' })} />)).all)).toBe(1)
    expect(items((await html(<FilterWrong searchParams={Promise.resolve({})} />)).all)).toBe(3)
    visit.search = 'to=Long+Sound'
    const { container } = render(await FilterRight())
    expect(within(container).getAllByRole('listitem').map((item) => item.textContent)).toEqual(['11:40 to Long Sound'])
  })
  test('shell: one slow name holds back the whole page, or only itself', async () => {
    visit.cookies = { name: 'Ines' }
    // As in an app, something stands around the page. Without it, React holds the first piece back.
    const wrong = await html(<body><ShellWrong /></body>)
    const right = await html(<body><ShellRight /></body>)
    expect(wrong.first).toContain('Loading…')
    expect(wrong.first).not.toContain('North Harbour')
    expect(right.first).toContain('North Harbour')
    expect(right.first).toContain('The ticket office opens at 07:00.')
    for (const { all } of [wrong, right]) expect(all).toContain('Hello Ines')
  })
  test('all: every sailing at the build, or only this week’s', async () => {
    expect(await allWrong.generateStaticParams()).toHaveLength(40)
    expect(await allRight.generateStaticParams()).toEqual([{ id: '38' }, { id: '39' }, { id: '40' }])
    for (const Page of [AllWrong, AllRight]) expect((await html(<Page params={Promise.resolve({ id: '1' })} />)).all).toContain('Sailing 1')
  })
})

describe('questions', () => {
  test('next: the page holds the answer of the moment it was made', async () => {
    vi.useFakeTimers({ now: new Date('2026-12-23T08:00:00Z'), toFake: ['Date'] }) // 09:00 in Oslo
    const made = (await html(<NextSailingPage />)).all
    vi.setSystemTime(new Date('2026-12-23T12:00:00Z'))
    const later = (await html(<NextSailingPage />)).all
    vi.useRealTimers()
    expect([made, later]).toEqual(['<p>Next sailing: 11:40</p>', '<p>Next sailing: 17:30</p>'])
  })
  test('spot: only the text size depends on the cookie', async () => {
    expect((await html(<SpotPage />)).all).not.toContain('text-xl')
    visit.cookies = { 'large-text': '1' }
    expect((await html(<SpotPage />)).all).toContain('text-xl')
  })
})
