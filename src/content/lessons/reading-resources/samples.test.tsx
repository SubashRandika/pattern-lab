import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { createContext, type ReactNode, Suspense, use, useEffect, useState } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

// Each test imports the samples again, so that `server.down` starts as false.
async function load() {
  vi.resetModules()
  return {
    data: await import('./samples/podcast-data'),
    podcast: await import('./samples/podcast'),
    episode1: await import('./samples/episode-1'),
    episode2: await import('./samples/episode-2'),
    basic: await import('./samples/basic'),
    missing: await import('./samples/missing'),
    transcript: await import('./samples/transcript'),
    episodePage: await import('./samples/episode-page'),
    recap: await import('./samples/recap'),
    tryWrong: await import('./samples/mistake-try-wrong'),
    tryRight: await import('./samples/mistake-try-right'),
    asyncWrong: await import('./samples/mistake-async-wrong'),
    asyncRight: await import('./samples/mistake-async-right'),
    everyWrong: await import('./samples/mistake-every-wrong'),
    everyRight: await import('./samples/mistake-every-right'),
    awaitWrong: await import('./samples/mistake-await-wrong'),
    awaitRight: await import('./samples/mistake-await-right'),
    questionCopy: await import('./samples/question-copy'),
  }
}

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => vi.useRealTimers())

/** Moves time on in short steps, so that React shows what arrives at each moment. */
async function after(ms: number) {
  for (let left = ms; left > 0; left -= 50) await act(() => vi.advanceTimersByTimeAsync(Math.min(50, left)))
}
async function show(ui: ReactNode) {
  await act(async () => { render(ui) })
}
async function click(name: string | RegExp) {
  await act(async () => { fireEvent.click(screen.getByRole('button', { name })) })
}

/** Everything that was put on the page while watching, also what was taken off again at once. */
function watch() {
  const added: string[] = []
  const observer = new MutationObserver((records) => {
    for (const r of records) for (const node of r.addedNodes) added.push(node.textContent ?? '')
  })
  observer.observe(document.body, { subtree: true, childList: true })
  return { saw: (text: string) => { for (const r of observer.takeRecords()) for (const node of r.addedNodes) added.push(node.textContent ?? ''); return added.some((t) => t.includes(text)) } }
}

const status = () => screen.queryAllByRole('status').map((s) => s.textContent)
const lines = () => screen.queryByRole('list')
const errorsLogged = () => vi.spyOn(console, 'error').mockImplementation(() => {})
const logged = (spy: ReturnType<typeof errorsLogged>) => spy.mock.calls.map((c) => c.map(String).join(' ')).join('\n')

describe('the main example', () => {
  test('an episode opens at once, and its transcript is not read until it is opened', async () => {
    const { podcast } = await load()
    await show(<podcast.Podcast />)
    await click('Bees on the roof')
    expect(screen.getByRole('heading', { name: 'Bees on the roof' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Show transcript' })).toBeInTheDocument()
    expect(status()).toEqual([])
    await after(1100)
    expect(lines()).toBeNull()
    expect(status()).toEqual([])
  })

  test('opened in a transition, a transcript that has arrived appears at once, without the loading message', async () => {
    const { podcast } = await load()
    await show(<podcast.Podcast />)
    await click('Bees on the roof')
    await after(1100)
    const page = watch()
    await click('Show transcript')
    expect(lines()).toHaveTextContent('0:00 Welcome to Small Hours. Tonight: bees.')
    expect(page.saw('Loading the transcript…')).toBe(false)
  })

  test('a transcript still on its way keeps the button, which says that it is opening', async () => {
    const { podcast } = await load()
    await show(<podcast.Podcast />)
    await click('The last night bus')
    await click('Show transcript')
    expect(screen.getByRole('button', { name: 'Opening the transcript…' })).toBeInTheDocument()
    expect(status()).toEqual([])
    await after(1100)
    expect(lines()).toHaveTextContent('Dev has driven it for eleven years.')
  })

  test('an episode without a transcript says so', async () => {
    const { podcast } = await load()
    await show(<podcast.Podcast />)
    await click('Live from the allotment')
    await click('Show transcript')
    await after(1100)
    expect(screen.getByText('No transcript for this episode.')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).toBeNull()
  })

  test('the text size comes from the context, read after the early return', async () => {
    const { podcast } = await load()
    await show(<podcast.Podcast />)
    await click('Bees on the roof')
    await click('Show transcript')
    await after(1100)
    expect(lines()).toHaveStyle({ fontSize: '16px' })
    await click('Larger text')
    expect(lines()).toHaveStyle({ fontSize: '20px' })
  })

  test('when the server is down, only the transcript fails, and the player stays', async () => {
    const { podcast, data } = await load()
    const spy = errorsLogged()
    data.server.down = true
    await show(<podcast.Podcast />)
    await click('Bees on the roof')
    await click('Show transcript')
    await after(1100)
    expect(screen.getByRole('alert')).toHaveTextContent('The transcript could not be loaded. Try again later.')
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument()
    expect(logged(spy)).toContain('The server did not answer')
  })

  test('another episode starts closed, and the same episode again keeps its open transcript', async () => {
    const { podcast } = await load()
    await show(<podcast.Podcast />)
    await click('Bees on the roof')
    await click('Show transcript')
    await after(1100)
    await click('Bees on the roof')
    expect(lines()).toHaveTextContent('Ruth keeps four hives')
    await click('The last night bus')
    expect(lines()).toBeNull()
    expect(screen.getByRole('button', { name: 'Show transcript' })).toBeInTheDocument()
  })
})

describe('the problem', () => {
  test('1: use at the top makes the button wait for the transcript', async () => {
    const { episode1, data } = await load()
    await show(<episode1.EpisodePage episode={data.episodes[0]!} transcript={data.fetchTranscript(41)} />)
    expect(screen.getByRole('heading', { name: 'Bees on the roof' })).toBeInTheDocument()
    expect(status()).toEqual(['Loading the transcript…'])
    expect(screen.queryByRole('button', { name: 'Show transcript' })).toBeNull()
    await after(900)
    expect(screen.queryByRole('button', { name: 'Show transcript' })).toBeNull()
    await after(200)
    expect(screen.getByRole('button', { name: 'Show transcript' })).toBeInTheDocument()
    expect(status()).toEqual([])
  })

  test('2: after the early return the button shows at once, but a missing transcript takes the whole page', async () => {
    const { episode2, data } = await load()
    const spy = errorsLogged()
    const transcript = data.fetchTranscript(43)
    transcript.catch(() => {})
    await show(<episode2.EpisodePage episode={data.episodes[2]!} transcript={transcript} />)
    expect(screen.getByRole('button', { name: 'Show transcript' })).toBeInTheDocument()
    await click('Show transcript')
    expect(status()).toEqual(['Loading the transcript…'])
    await after(1100)
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong.')
    expect(screen.queryByRole('heading')).toBeNull()
    expect(screen.queryByRole('button', { name: 'Play' })).toBeNull()
    expect(logged(spy)).toContain('Episode 43 has no transcript')
  })
})

describe('the concept', () => {
  test('a promise read for the first time suspends, even when it arrived long ago', async () => {
    const { basic, data } = await load()
    await show(<basic.EpisodePage title="Bees on the roof" transcript={data.fetchTranscript(41)} />)
    await after(5000)
    const page = watch()
    await click('Show transcript')
    await after(500)
    expect(page.saw('Loading the transcript…')).toBe(true)
    expect(lines()).toHaveTextContent('Ruth keeps four hives on a hotel roof.')
  })

  test('in an event handler, use throws, for a promise and for a context', async () => {
    const Size = createContext(16)
    const thrown: string[] = []
    const onError = (event: ErrorEvent) => { thrown.push(String(event.error?.message)); event.preventDefault() }
    window.addEventListener('error', onError)
    function Settings() {
      const [size, setSize] = useState(0)
      return <button onClick={() => setSize(use(Size))}>Size {size}</button>
    }
    const { questionCopy, data } = await load()
    const transcript = data.fetchTranscript(41)
    await after(1100)
    await show(<><questionCopy.CopyButton transcript={transcript} /><Settings /></>)
    await click('Copy the transcript')
    await click('Size 0')
    window.removeEventListener('error', onError)
    expect(thrown[0]).toMatch(/^Suspense Exception/)
    expect(thrown[1]).toMatch(/^Context can only be read while React is rendering/)
    expect(screen.getByRole('button', { name: 'Copy the transcript' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Size 0' })).toBeInTheDocument()
  })

  test('in an effect, use throws for a context too', async () => {
    const spy = errorsLogged()
    const Size = createContext(16)
    function Settings() {
      const [size, setSize] = useState(0)
      useEffect(() => setSize(use(Size)), [])
      return <p>Size {size}</p>
    }
    const { Boundary } = await import('./samples/parts')
    await show(<Boundary fallback={<p role="alert">Failed</p>}><Settings /></Boundary>)
    expect(screen.getByRole('alert')).toHaveTextContent('Failed')
    expect(logged(spy)).toContain('Context can only be read while React is rendering')
  })

  test('in an event handler, await waits for the promise', async () => {
    const { data } = await load()
    const transcript = data.fetchTranscript(41)
    function Count() {
      const [count, setCount] = useState(0)
      async function countLines() { setCount((await transcript).length) }
      return <button onClick={countLines}>Lines {count}</button>
    }
    await show(<Count />)
    await click('Lines 0')
    await after(1100)
    expect(screen.getByRole('button', { name: 'Lines 2' })).toBeInTheDocument()
  })

  test('.catch called in the component makes a new promise at every render, and React warns', async () => {
    const { data } = await load()
    const spy = errorsLogged()
    const transcript = data.fetchTranscript(43)
    const made = new Set<Promise<unknown>>()
    function Transcript() {
      const promise = transcript.catch(() => null)
      made.add(promise)
      const lines = use(promise)
      return <p>{lines === null ? 'No transcript for this episode.' : 'Lines'}</p>
    }
    await show(<Suspense fallback={<p role="status">Loading the transcript…</p>}><Transcript /></Suspense>)
    await after(1100)
    expect(made.size).toBeGreaterThan(1)
    expect(logged(spy)).toContain('A component was suspended by an uncached promise')
  })
})

describe('implementations', () => {
  test('basic: the title and the button at once, then the lines once opened', async () => {
    const { basic, data } = await load()
    await show(<basic.EpisodePage title="The last night bus" transcript={data.fetchTranscript(42)} />)
    expect(screen.getByRole('heading', { name: 'The last night bus' })).toBeInTheDocument()
    await click('Show transcript')
    expect(status()).toEqual(['Loading the transcript…'])
    await after(1100)
    expect(lines()).toHaveTextContent('The N29 leaves at ten past three.')
  })

  test('improved: the size from the context, and a missing transcript as an answer', async () => {
    const { missing, data } = await load()
    await show(
      <missing.TextSizeContext value={20}>
        <Suspense fallback={<p role="status">Loading the transcript…</p>}><missing.Transcript transcript={data.loadTranscript(41)} /></Suspense>
        <Suspense fallback={<p role="status">Loading the transcript…</p>}><missing.Transcript transcript={data.loadTranscript(43)} /></Suspense>
      </missing.TextSizeContext>,
    )
    for (const button of screen.getAllByRole('button', { name: 'Show transcript' })) await act(async () => { fireEvent.click(button) })
    await after(1100)
    expect(lines()).toHaveStyle({ fontSize: '20px' })
    expect(screen.getByText('No transcript for this episode.')).toBeInTheDocument()
  })

  test('typescript: the data module turns only “no transcript” into null', async () => {
    const { data } = await load()
    const results = Promise.allSettled([data.loadTranscript(41), data.loadTranscript(43), data.fetchTranscript(43)])
    await after(1100)
    const [found, none, raw] = await results
    expect(found).toMatchObject({ status: 'fulfilled', value: [{ at: '0:00' }, { at: '0:14' }] })
    expect(none).toEqual({ status: 'fulfilled', value: null })
    expect(raw.status === 'rejected' && raw.reason).toBeInstanceOf(data.NotFound)
    data.server.down = true
    const down = Promise.allSettled([data.loadTranscript(41)])
    await after(1100)
    expect((await down)[0]).toMatchObject({ status: 'rejected', reason: { message: 'The server did not answer' } })
  })

  test('real world: the Server Component returns before the transcript arrives, and the part reads it later', async () => {
    const { episodePage } = await load()
    let page: ReactNode = null
    void episodePage.default({ params: Promise.resolve({ id: '41' }) }).then((p) => { page = p })
    await after(150)
    expect(page).not.toBeNull()
    await show(page)
    expect(screen.getByRole('heading', { name: 'Bees on the roof' })).toBeInTheDocument()
    await click('Show transcript')
    expect(screen.getByRole('button', { name: 'Opening the transcript…' })).toBeInTheDocument()
    await after(1000)
    expect(lines()).toHaveTextContent('Welcome to Small Hours.')
  })

  test('the recap: the button at once, then the lines, or the answer that there are none', async () => {
    const { recap } = await load()
    await show(<>
      <Suspense fallback={<p role="status">Loading…</p>}><recap.Transcript transcript={recap.loadTranscript(42)} /></Suspense>
      <Suspense fallback={<p role="status">Loading…</p>}><recap.Transcript transcript={recap.loadTranscript(43)} /></Suspense>
    </>)
    for (const button of screen.getAllByRole('button', { name: 'Show transcript' })) await act(async () => { fireEvent.click(button) })
    await after(1100)
    expect(lines()).toHaveTextContent('Dev has driven it')
    expect(screen.getByText('No transcript for this episode.')).toBeInTheDocument()
  })
})

describe('mistakes', () => {
  test('use inside try/catch: “No transcript” for an episode that has one, and it stays', async () => {
    const { tryWrong, tryRight, data } = await load()
    const spy = errorsLogged()
    await show(<tryWrong.TranscriptSection transcript={data.fetchTranscript(41)} />)
    await click('Show transcript')
    await after(2000)
    expect(screen.getByText('No transcript for this episode.')).toBeInTheDocument()
    expect(lines()).toBeNull()
    expect(logged(spy)).toContain('`use` was called from inside a try/catch block')
    cleanup()
    await show(<tryRight.TranscriptSection transcript={data.loadTranscript(41)} />)
    await click('Show transcript')
    await after(1100)
    expect(lines()).toHaveTextContent('Ruth keeps four hives')
  })

  test('an async component: React logs it, and each render brings the loading message back', async () => {
    const { asyncWrong, asyncRight, data } = await load()
    const spy = errorsLogged()
    await show(<asyncWrong.Transcript transcript={data.fetchTranscript(41)} />)
    await after(1100)
    expect(lines()).toHaveTextContent('Ruth keeps four hives')
    expect(logged(spy)).toContain('is an async Client Component')
    let page = watch()
    await click('Larger text')
    await after(500)
    expect(page.saw('Loading the transcript…')).toBe(true)
    expect(lines()).toHaveStyle({ fontSize: '18px' })
    cleanup()
    await show(<asyncRight.Transcript transcript={data.fetchTranscript(42)} />)
    await after(1100)
    page = watch()
    await click('Larger text')
    await after(500)
    expect(page.saw('Loading the transcript…')).toBe(false)
    expect(lines()).toHaveStyle({ fontSize: '18px' })
  })

  test('catching every failure: when the server is down, every episode “has no transcript”', async () => {
    const { everyWrong, everyRight, data } = await load()
    const spy = errorsLogged()
    data.server.down = true
    await show(<everyWrong.TranscriptSection transcript={everyWrong.loadTranscript(41)} />)
    await click('Show transcript')
    await after(1100)
    expect(screen.getByText('No transcript for this episode.')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).toBeNull()
    cleanup()
    await show(<everyRight.TranscriptSection transcript={everyRight.loadTranscript(41)} />)
    await click('Show transcript')
    await after(1100)
    expect(screen.getByRole('alert')).toHaveTextContent('The transcript could not be loaded.')
    expect(logged(spy)).toContain('The server did not answer')
    data.server.down = false
    cleanup()
    await show(<everyRight.TranscriptSection transcript={everyRight.loadTranscript(43)} />)
    await click('Show transcript')
    await after(1100)
    expect(screen.getByText('No transcript for this episode.')).toBeInTheDocument()
  })

  test('awaiting the transcript before opening: the episode opens a second late', async () => {
    const { awaitWrong, awaitRight } = await load()
    await show(<awaitWrong.Podcast />)
    await click('Bees on the roof')
    await after(900)
    expect(screen.queryByRole('heading')).toBeNull()
    await after(200)
    expect(screen.getByRole('heading', { name: 'Bees on the roof' })).toBeInTheDocument()
    cleanup()
    await show(<awaitRight.Podcast />)
    await click('Bees on the roof')
    expect(screen.getByRole('heading', { name: 'Bees on the roof' })).toBeInTheDocument()
    await click('Show transcript')
    await after(1100)
    expect(lines()).toHaveTextContent('Ruth keeps four hives')
  })
})
