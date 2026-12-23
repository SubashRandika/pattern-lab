import { Suspense, type ReactNode } from 'react'
import { renderToReadableStream, renderToString, resume } from 'react-dom/server.edge'
import { prerender } from 'react-dom/static.edge'
import { act, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { pieceOf, pieces } from './read-stream'
import AnyResort from './samples/any-resort'
import { ErrorBoundary } from './samples/error-boundary'
import ErrorRight from './samples/mistake-error-right'
import JumpRight from './samples/mistake-jump-right'
import JumpWrong from './samples/mistake-jump-wrong'
import LayoutRight from './samples/mistake-layout-right'
import LayoutWrong from './samples/mistake-layout-wrong'
import StatusRight from './samples/mistake-status-right'
import StatusWrong from './samples/mistake-status-wrong'
import Loading from './samples/loading'
import PageOne from './samples/page-1'
import PageTwo from './samples/page-2'
import QuestionLine from './samples/question-line'
import QuestionOrder from './samples/question-order'
import Recap from './samples/recap'
import ResortPage from './samples/resort-page'
import { answer } from './samples/server'

// Outside Next.js, there is no visit to wait for.
vi.mock('next/server', () => ({ connection: async () => {} }))
// React's own server renderer runs the samples. Status codes, `error.tsx` and what Edge shows were checked in real builds: see D-107.

let errors: string[]
const send = async (page: ReactNode) => {
  return pieces(await renderToReadableStream(<html><body>{page}</body></html>, { onError: (error) => void errors.push(String(error)) }))
}
const at = (slug: string) => ({ params: Promise.resolve({ slug }) })

// The resort answers ten times as fast. What counts is the order of the pieces, not the time between them.
const { setTimeout: later } = globalThis
beforeEach(() => {
  errors = []
  vi.stubGlobal('setTimeout', (run: () => void, ms = 0) => later(run, ms >= 500 ? ms / 10 : ms))
})
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals() })

test('discover: nothing is sent before the slowest answer, and a Suspense below the wait changes nothing', async () => {
  for (const page of [<PageOne key="1" />, <PageTwo key="2" />]) {
    const got = await send(page)
    expect(got[0]!.html).toContain('140 cm')
  }
})

test('basic: the loading page is sent first, and the real one follows', async () => {
  const got = await send(<Suspense fallback={<Loading />}><PageOne /></Suspense>)
  expect(got[0]!.html).toContain('Asking the mountain…')
  expect(got[0]!.html).not.toContain('140 cm')
  expect(pieceOf(got, '140 cm')).toBeGreaterThan(0)
})

test('improved and recap: the title first, then each part when it is ready, in any order', async () => {
  const got = await send(<ResortPage />)
  for (const text of ['Larch Valley', 'Measuring the snow…', 'Asking the lifts…']) expect(got[0]!.html).toContain(text)
  const [lifts, snow] = [pieceOf(got, 'Ridge chair is open'), pieceOf(got, 'Summit: 140 cm')]
  expect(lifts).toBeGreaterThan(0)
  expect(snow).toBeGreaterThan(lifts)
  // A small script in the answer moves the part to its place.
  expect(got[lifts]!.html).toMatch(/<div hidden id="S:1">[^]*<script>/)

  const recap = await send(<Recap />)
  expect(recap[0]!.html).toContain('<h1>Larch Valley</h1>')
  expect(pieceOf(recap, 'Snow on the summit: 140 cm')).toBeGreaterThan(0)
})

test('recommended: an unknown resort fails before anything is sent, a known one is sent in pieces', async () => {
  await expect(send(<AnyResort {...at('nowhere')} />)).rejects.toMatchObject({ digest: expect.stringContaining('404') })
  const got = await send(<AnyResort {...at('larch-valley')} />)
  expect(got[0]!.html).toContain('<h1>Larch Valley</h1>')
  expect(pieceOf(got, 'Summit: 140 cm')).toBeGreaterThan(0)
})

test('real world: a page in pieces, or a clear failure when the first piece cannot be made', async () => {
  const report = vi.spyOn(console, 'error').mockImplementation(() => {})
  const good = await answer(new Request('http://resort.test/'))
  expect(good.status).toBe(200)
  const got = await pieces(good.body!)
  expect(got[0]!.html).toContain('<script type="module" src="/app.js"')
  expect(got[0]!.html).not.toContain('140 cm')

  // A visitor who leaves: the work that still waits is given up.
  const leave = new AbortController()
  const left = await answer(new Request('http://resort.test/', { signal: leave.signal }))
  leave.abort()
  expect((await pieces(left.body!)).some(({ html }) => html.includes('140 cm'))).toBe(false)
  expect(report).toHaveBeenCalled()
})

test('real world: a failure outside Suspense gives 500', async () => {
  vi.resetModules()
  vi.doMock('./samples/resort-page', () => ({ default: () => { throw new Error('No title') } }))
  const report = vi.spyOn(console, 'error').mockImplementation(() => {})
  const { answer: broken } = await import('./samples/server')
  expect((await broken(new Request('http://resort.test/'))).status).toBe(500)
  expect(report).toHaveBeenCalled()
  vi.doUnmock('./samples/resort-page')
})

test('concept: allReady waits for everything, and so does prerender', async () => {
  const stream = await renderToReadableStream(<html><body><Recap /></body></html>)
  await stream.allReady
  const html = await new Response(stream).text()
  expect(html).toContain('140')
  expect(html).not.toContain('Measuring the snow…')

  const { prelude } = await prerender(<html><body><Recap /></body></html>)
  expect(await new Response(prelude).text()).not.toContain('Measuring the snow…')
})

test('concept: renderToString cannot wait, and leaves the part to the browser', () => {
  const html = renderToString(<ResortPage />)
  expect(html).toContain('Measuring the snow…')
  expect(html).not.toContain('140')
})

test('concept: a page can be made up to its waiting parts, and resumed at the visit', async () => {
  const stop = new AbortController()
  const page = <html><body><Recap /></body></html>
  const making = prerender(page, { signal: stop.signal, onError: () => {} })
  setTimeout(() => stop.abort(), 50)
  const { prelude, postponed } = await making
  const early = await new Response(prelude).text()
  expect(early).toContain('<h1>Larch Valley</h1>')
  expect(early).toContain('Measuring the snow…')
  const rest = (await pieces(await resume(page, postponed!))).map(({ html }) => html).join('')
  expect(rest).toContain('140 cm')
  expect(rest).not.toContain('<h1>')
})

test('mistake: a part that finds nothing speaks up after the first piece', async () => {
  const wrong = await send(<StatusWrong {...at('nowhere')} />)
  expect(wrong[0]!.html).toContain('Loading…')
  expect(errors).toHaveLength(1)
  await expect(send(<StatusRight {...at('nowhere')} />)).rejects.toMatchObject({ digest: expect.stringContaining('404') })
})

test('mistake: a boundary around the part keeps the rest of the page', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  const got = await send(<ErrorRight />)
  expect(got[0]!.html).toContain('The village is open all year.')
  expect(errors).toEqual(['Error: The weather station does not answer'])
  // In the browser, React runs the part again there, and the nearest boundary catches it.
  const Broken = () => { throw new Error('The weather station does not answer') }
  const part = <Suspense fallback="…"><Broken /></Suspense>
  await act(async () => { render(<ErrorBoundary fallback={<p>Whole page</p>}><h1>Broken Peak</h1><ErrorBoundary fallback={<p role="alert">No snow report today.</p>}>{part}</ErrorBoundary></ErrorBoundary>) })
  expect(screen.getByRole('heading')).toBeInTheDocument()
  expect(screen.getByRole('alert')).toHaveTextContent('No snow report today.')
})

test('mistake: a layout that waits holds back the loading page too', async () => {
  const inside = <Suspense fallback={<Loading />}><PageOne /></Suspense>
  const [wrong, right] = await Promise.all([send(<LayoutWrong>{inside}</LayoutWrong>), send(<LayoutRight>{inside}</LayoutRight>)])
  expect(wrong[0]!.html).toContain('4 lifts are open')
  expect(right[0]!.html).not.toContain('4 lifts are open')
  expect(right[0]!.html).toContain('Asking the mountain…')
  expect(pieceOf(right, '4 lifts are open')).toBeGreaterThan(0)
})

test('mistake: both send the link at once, and only one keeps room for the list', async () => {
  const [wrong, right] = await Promise.all([send(<JumpWrong />), send(<JumpRight />)])
  for (const got of [wrong, right]) expect(got[0]!.html).toContain('Buy a day ticket')
  expect(right[0]!.html).toContain('min-height:9rem')
})

test('questions: one boundary waits for its slowest part, and an await above holds everything', async () => {
  const order = await send(<QuestionOrder />)
  expect(order[0]!.html).toContain('Today')
  // The lifts may be sent before the snow, but only the script moves them into view, and it comes with the last part.
  expect(pieceOf(order, '$RC("')).toBeGreaterThanOrEqual(pieceOf(order, '140 cm'))

  const line = await send(<QuestionLine />)
  expect(line[0]!.html).toContain('140 cm')
  expect(pieceOf(line, 'Ridge chair is open')).toBeGreaterThan(0)
})
