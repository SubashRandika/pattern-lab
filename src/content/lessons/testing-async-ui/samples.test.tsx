import { act, render, screen, waitFor } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { useEffect, useState } from 'react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { describeSample } from '@/test/describe-sample'
import { DonorCard } from './samples/donor-card'
import { FreeTimes as FreeTimes1 } from './samples/free-times-1'
import type * as Server from './samples/server'

/** Loads a sample with one module replaced. */
const withModule = (path: string, module: object, load: () => Promise<unknown>) => () => {
  vi.doMock(path, () => module)
  return load()
}
const real = (load: () => Promise<unknown>) => () => {
  for (const path of ['./samples/free-times', './samples/load-times', './samples/server', './samples/donor-card', './samples/held-time']) vi.doUnmock(path)
  return load()
}
const loadFrom = (address: string) => ({ loadTimes: async (signal: AbortSignal) => {
  const response = await fetch(address, { signal })
  if (!response.ok) throw new Error('failed')
  return response.json() as Promise<string[]>
} })
/** The page answers after a while, whatever the server does. */
function After({ ms }: { ms: number }) {
  const [here, setHere] = useState(false)
  useEffect(() => { const timer = setTimeout(() => setHere(true), ms); return () => clearTimeout(timer) }, [ms])
  return here ? <p>09:30</p> : <p>Loading times…</p>
}

function HeldForEver() {
  const [held, setHeld] = useState(false)
  return held ? <p role="status">09:30 is held for you</p> : <button onClick={() => setHeld(true)}>Hold 09:30</button>
}

// The samples named .test run with our tests too, and pass.
describe('the problem', () => {
  describeSample('an answer after 600 ms fails the test that waits 500', withModule('./samples/free-times-1', { FreeTimes: () => <After ms={600} /> }, () => import('./samples/free-times-1.test')), ['fails'])

  test('when the server says no, the page goes on saying that it loads', async () => {
    vi.stubGlobal('fetch', async () => new Response(null, { status: 500 }))
    render(<FreeTimes1 />)
    await act(async () => { await new Promise((resolve) => setTimeout(resolve, 50)) })
    expect(screen.getByText('Loading times…')).toBeVisible()
    vi.unstubAllGlobals()
  })
})

describe('the tests notice what is broken', () => {
  const silent = { FreeTimes: () => <p>Loading times…</p> }
  const again = () => import('./samples/try-again.test')
  describeSample('a page that never says it failed', withModule('./samples/free-times', silent, again), ['fails', 'fails'])
  describeSample('the recap notices it too', withModule('./samples/free-times', silent, () => import('./samples/recap')), ['fails'])
  describeSample('the recap passes', real(() => import('./samples/recap')), ['passes'])
  describeSample('a page that does not say it is loading', withModule('./samples/free-times', { FreeTimes: () => <p>14:15</p> }, () => import('./samples/free-times.test')), ['fails', 'fails'])
  describeSample('a card without fallback and message', withModule('./samples/donor-card', { DonorCard: ({ group }: { group: Promise<string> }) => { group.catch(() => {}); return <p>Blood group 0+</p> } }, () => import('./samples/donor-card.test')), ['fails', 'fails'])
  describeSample('a time that is never given back', withModule('./samples/held-time', { HeldTime: HeldForEver }, () => import('./samples/held-time.test')), ['fails'])
})

describe('mistakes', () => {
  /** The same server, but it says no to everything. */
  const refusing = (load: () => Promise<unknown>) => () => {
    vi.doMock('./samples/server', async (original) => {
      const real = await original<typeof Server>()
      return { ...real, startServer: () => {
        real.startServer()
        real.server.resetHandlers(http.get('/api/times', () => new HttpResponse(null, { status: 500 })))
      } }
    })
    return load()
  }
  const earlyRight = () => import('./samples/mistake-early-right')
  describeSample('too early, wrong: passes, though the page fails to load', refusing(() => import('./samples/mistake-early-wrong')), ['passes'])
  describeSample('too early, right: notices it', refusing(earlyRight), ['fails'])
  describeSample('too early, right: passes when it loads', real(earlyRight), ['passes'])

  describeSample('a click in waitFor books more than once', () => import('./samples/mistake-waitfor-wrong'), ['fails'])
  describeSample('a click before it books once', () => import('./samples/mistake-waitfor-right'), ['passes'])

  const typo = loadFrom('/api/tims')
  const fetchRight = () => import('./samples/mistake-fetch-right')
  describeSample('fetch by hand, wrong: passes for a wrong address', withModule('./samples/load-times', typo, () => import('./samples/mistake-fetch-wrong')), ['passes'])
  describeSample('fetch by hand, right: notices it', withModule('./samples/load-times', typo, fetchRight), ['fails'])
  describeSample('fetch by hand, right: passes for the right one', real(fetchRight), ['passes'])
  describeSample('fake timers, right', real(() => import('./samples/mistake-timers-right')), ['passes'])
})

describe('questions', () => {
  describeSample('a plain render stays at the fallback', real(() => import('./samples/question-suspense')), ['fails'])
  describeSample('the server goes on saying no', real(() => import('./samples/question-spot')), ['fails'])
})

describe('what the concept says', () => {
  afterEach(() => { vi.useRealTimers() })

  test('findBy gives up after about a second', async () => {
    render(<After ms={5000} />)
    const start = performance.now()
    await expect(screen.findByText('09:30')).rejects.toThrow('Unable to find an element with the text: 09:30')
    expect(performance.now() - start).toBeGreaterThan(950)
    expect(performance.now() - start).toBeLessThan(2500)
  })

  test('findBy can wait longer, and waitFor tries its function again until it passes', async () => {
    render(<After ms={1200} />)
    let tries = 0
    await waitFor(() => { tries++; expect(screen.queryByText('Loading times…')).toBeNull() }, { timeout: 3000 })
    expect(tries).toBeGreaterThan(5)
    expect(await screen.findByText('09:30', {}, { timeout: 3000 })).toBeVisible()
  })

  test('an awaited act shows what a promise brings, also when it is ready', async () => {
    await act(async () => { render(<DonorCard group={Promise.resolve('A−')} />) })
    expect(screen.getByText('Blood group A−')).toBeVisible()
  })

  test('without onCaughtError, React writes the error to the console', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const answer = Promise.withResolvers<string>()
    await act(async () => { render(<DonorCard group={answer.promise} />) })
    await act(async () => answer.reject(new Error('No card')))
    expect(screen.getByRole('alert')).toBeVisible()
    expect(error).toHaveBeenCalled()
  })

  // The address does not exist, so a request that gets out fails by itself, and reaches nobody.
  test.each([['onUnhandledFrame', true], ['onUnhandledRequest', false]])('MSW 3: %s stops an unknown request: %s', async (option, stops) => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(console, 'warn').mockImplementation(() => {})
    const server = setupServer(http.get('/api/times', () => HttpResponse.json([])))
    server.listen({ [option]: 'error' })
    const failure = await fetch('http://pattern-lab.invalid/').catch((e: Error) => e)
    server.close()
    expect(String((failure as Error).cause).includes('[MSW]')).toBe(stops)
    expect(error.mock.calls.length > 0).toBe(stops)
  })
})

// Last, because its test never ends by itself.
describe('mistakes, the one that hangs', () => {
  describeSample('fake timers, wrong: the click never ends', () => {
    vi.setConfig({ testTimeout: 1000 })
    return import('./samples/mistake-timers-wrong')
  }, ['fails'])
})
