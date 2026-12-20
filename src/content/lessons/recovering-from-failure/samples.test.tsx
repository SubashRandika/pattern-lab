import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { type ReactNode, Suspense, useState } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

// Each test imports the samples again, so that the server starts afresh: not busy, no bikes taken, no requests.
async function load() {
  vi.resetModules()
  return {
    bikes: await import('./samples/bikes'),
    retry: await import('./samples/retry'),
    station: await import('./samples/station'),
    page: await import('./samples/station-page'),
    app: await import('./samples/app'),
    station1: await import('./samples/station-1'),
    station2: await import('./samples/station-2'),
    tryAgain: await import('./samples/try-again'),
    offline: await import('./samples/offline'),
    recap: await import('./samples/recap'),
    effectWrong: await import('./samples/mistake-effect-wrong'),
    effectRight: await import('./samples/mistake-effect-right'),
    messageWrong: await import('./samples/mistake-message-wrong'),
    messageRight: await import('./samples/mistake-message-right'),
    unlock: await import('./samples/unlock'),
    unlockWrong: await import('./samples/mistake-unlock-wrong'),
    unlockRight: await import('./samples/mistake-unlock-right'),
    questionCache: await import('./samples/question-cache'),
    questionRetry: await import('./samples/question-retry'),
    starterApp: await import('./samples/challenge/starter/app'),
  }
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] })
  vi.spyOn(console, 'error').mockImplementation(() => {}) // React logs the errors that boundaries catch
})
afterEach(() => vi.useRealTimers())

/** Moves time on in short steps, so that React shows what arrives at each moment. */
async function after(ms: number) {
  for (let left = ms; left > 0; left -= 50) await act(() => vi.advanceTimersByTimeAsync(Math.min(50, left)))
}
async function show(ui: ReactNode) {
  await act(async () => { render(ui) })
}
async function click(name: string) {
  await act(async () => { fireEvent.click(screen.getByRole('button', { name })) })
}
const status = () => screen.queryAllByRole('status').map((s) => s.textContent).join(' ')
const alert = () => screen.queryByRole('alert')?.textContent ?? null
const numbers = () => screen.queryByText(/bikes, \d+ free docks$/)?.textContent ?? null

describe('the main example', () => {
  test('a busy server is asked again after 1 second, then 2, and the station appears', async () => {
    const { page, bikes } = await load()
    bikes.server.busyFor = 2
    await show(<page.StationPage code="1001" />)
    await after(1250)
    expect(bikes.server.requests).toBe(1)
    await after(100) // 0.3 seconds for the 503, and a wait of 1 second
    expect(bikes.server.requests).toBe(2)
    await after(2300) // 0.3 seconds for the second 503, and a wait of 2 seconds
    expect(bikes.server.requests).toBe(3)
    expect(status()).toBe('Loading the station…')
    await after(350)
    expect(numbers()).toBe('6 bikes, 9 free docks')
    expect(status()).toMatch(/^Updated at \d\d:\d\d:\d\d\.$/)
  })

  test('after 3 tries it says what failed and what to do, and Try again loads it again', async () => {
    const { page, bikes } = await load()
    bikes.server.busyFor = 5
    await show(<page.StationPage code="1001" />)
    await after(4000)
    expect(bikes.server.requests).toBe(3)
    expect(alert()).toBe('The bike server is busy, so this station could not be loaded. Wait a minute, then try again.Try again')
    await click('Try again')
    expect(bikes.server.requests).toBe(4)
    expect(status()).toBe('Loading the station…')
    await after(4000)
    expect(numbers()).toBe('6 bikes, 9 free docks')
  })

  test('a station that does not exist is an answer, given after one request', async () => {
    const { page, bikes } = await load()
    await show(<page.StationPage code="1003" />)
    await after(350)
    expect(screen.getByText('There is no station 1003. It may have closed: choose another one.')).toBeInTheDocument()
    await after(3000)
    expect(bikes.server.requests).toBe(1)
    expect(alert()).toBeNull()
  })

  test('a refresh that fails keeps the last numbers, and says when they are from', async () => {
    const { page, bikes } = await load()
    await show(<page.StationPage code="1001" />)
    await after(350)
    expect(numbers()).toBe('6 bikes, 9 free docks')
    bikes.server.busyFor = 1
    await after(30_000) // 30 seconds after the numbers appeared, the refresh starts
    expect(numbers()).toBe('6 bikes, 9 free docks')
    expect(status()).toMatch(/^Updated at/)
    await after(350)
    expect(numbers()).toBe('6 bikes, 9 free docks')
    expect(status()).toMatch(/^Could not update at \d\d:\d\d:\d\d\. These numbers are from \d\d:\d\d:\d\d\.$/)
    await after(30_350) // and again 30 seconds after the failed one
    expect(numbers()).toBe('5 bikes, 9 free docks')
    expect(status()).toMatch(/^Updated at/)
    expect(bikes.server.requests).toBe(3)
  })

  test('the playground: each station has its own page, and the server can be made busy', async () => {
    const { app, bikes } = await load()
    await show(<app.App />)
    await after(350)
    expect(screen.getByRole('heading', { name: 'Riverside Docks' })).toBeInTheDocument()
    await click('Busy for 5 requests')
    await click('Market Square')
    await after(4000)
    expect(alert()).toContain('The bike server is busy')
    await click('Old Mill (closed)')
    await after(4000) // two more 503s, then the 404, which is not retried
    expect(screen.getByText('There is no station 1003. It may have closed: choose another one.')).toBeInTheDocument()
    expect(bikes.server.busyFor).toBe(0)
  })
})

describe('the problem', () => {
  test('1: Try again on the same promise fails again at once, without asking the server', async () => {
    const { station1, bikes } = await load()
    bikes.server.busyFor = 1
    await show(<station1.StationPage code="1001" />)
    await after(350)
    expect(alert()).toBe('Something went wrong.Try again')
    await click('Try again')
    expect(alert()).toBe('Something went wrong.Try again')
    await after(1000)
    expect(alert()).toBe('Something went wrong.Try again')
    expect(bikes.server.requests).toBe(1)
  })

  test('2: a refresh that fails, in a transition, replaces the numbers with the error', async () => {
    const { station1, bikes } = await load()
    await show(<station1.StationPage code="1001" />)
    await after(350)
    expect(numbers()).toBe('6 bikes, 9 free docks')
    bikes.server.busyFor = 1
    await after(30_000)
    expect(numbers()).toBeNull()
    expect(alert()).toBe('Something went wrong.Try again')
  })

  test('3: trying until it works asks three times a second, and never gives up on a station that has closed', async () => {
    const { station2, bikes } = await load()
    await show(<station2.StationPage code="1003" />)
    await after(2950)
    expect(status()).toBe('Loading the station…')
    expect(bikes.server.requests).toBe(10)
  })
})

describe('the concept', () => {
  test('only failures that can pass are retried', async () => {
    const { retry, bikes } = await load()
    for (const status of [429, 502, 503, 504]) expect(retry.canPass(new bikes.HttpError(status))).toBe(true)
    expect(retry.canPass(new TypeError('Failed to fetch'))).toBe(true)
    for (const status of [400, 401, 403, 404, 500]) expect(retry.canPass(new bikes.HttpError(status))).toBe(false)
  })

  test('the message says what failed, and what to do', async () => {
    const { station, bikes } = await load()
    expect(station.whatFailed(new bikes.HttpError(503))).toBe('The bike server is busy, so this station could not be loaded. Wait a minute, then try again.')
    expect(station.whatFailed(new TypeError('Failed to fetch'))).toBe('The page could not reach the bike server. Check your connection, then try again.')
    expect(station.whatFailed(new bikes.HttpError(500))).toBe('This station could not be loaded. Try again, or come back later.')
  })
})

describe('implementations', () => {
  test('basic: Try again makes a new request and a new boundary', async () => {
    const { tryAgain, bikes } = await load()
    bikes.server.busyFor = 1
    await show(<tryAgain.StationPage code="1002" />)
    await after(350)
    expect(alert()).toBe('This station could not be loaded.Try again')
    await click('Try again')
    expect(status()).toBe('Loading the station…')
    await after(350)
    expect(numbers()).toBe('2 bikes, 13 free docks')
    expect(bikes.server.requests).toBe(2)
  })

  test('improved: withRetries gives up at once on a 404, and after 3 tries on a 503', async () => {
    const { retry, bikes } = await load()
    const missing = retry.withRetries(() => bikes.fetchStation('1003')).catch((error: unknown) => error)
    await after(350)
    expect(await missing).toMatchObject({ status: 404 })
    expect(bikes.server.requests).toBe(1)
    bikes.server.busyFor = 10
    const busy = retry.withRetries(() => bikes.fetchStation('1001')).catch((error: unknown) => error)
    await after(4000)
    expect(await busy).toMatchObject({ status: 503 })
    expect(bikes.server.requests).toBe(4)
  })

  test('typescript: loadStation gives null for a station that does not exist, and refreshStation keeps the last numbers', async () => {
    const { station, bikes } = await load()
    const results = Promise.all([station.loadStation('1003'), station.loadStation('1001')])
    await after(350)
    const [missing, found] = await results
    expect(missing).toMatchObject({ station: null, failedAt: null })
    expect(found).toMatchObject({ station: { bikes: 6 }, failedAt: null })
    bikes.server.busyFor = 1
    const refreshed = station.refreshStation('1001', Promise.resolve(found))
    await after(350)
    expect(await refreshed).toMatchObject({ station: { bikes: 6 }, updatedAt: found.updatedAt })
    expect((await refreshed).failedAt).toBeGreaterThan(found.updatedAt)
  })

  test('real world: a notice while offline, and a call when the connection is back', async () => {
    const { offline } = await load()
    const onBack = vi.fn()
    const online = vi.spyOn(navigator, 'onLine', 'get')
    await show(<offline.OfflineNotice onBack={onBack} />)
    expect(status()).toBe('')
    online.mockReturnValue(false)
    await act(async () => { window.dispatchEvent(new Event('offline')) })
    expect(status()).toBe('You are offline. The page will try again when the connection is back.')
    online.mockReturnValue(true)
    await act(async () => { window.dispatchEvent(new Event('online')) })
    expect(status()).toBe('')
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  test('the recap: withRetries retries a 503, and Bikes refreshes while it is on screen, keeping its number when a refresh fails', async () => {
    const { recap, bikes, station } = await load()
    bikes.server.busyFor = 2
    const found = recap.withRetries(() => bikes.fetchStation('1001'))
    await after(3950)
    expect(await found).toMatchObject({ bikes: 6 })
    function Page() {
      const [snapshot, setSnapshot] = useState(() => station.loadStation('1002'))
      return <Suspense fallback={<p role="status">Loading…</p>}><recap.Bikes code="1002" snapshot={snapshot} setSnapshot={setSnapshot} /></Suspense>
    }
    await show(<Page />)
    await after(350)
    expect(screen.getByText('2 bikes')).toBeInTheDocument()
    bikes.server.busyFor = 1
    await after(30_350)
    expect(screen.getByText('2 bikes, not updated')).toBeInTheDocument()
    await after(30_350)
    expect(screen.getByText('1 bikes')).toBeInTheDocument()
  })

  test('the starter of the challenge runs in the playground, with a server that is busy now and then', async () => {
    const { starterApp } = await load()
    await show(<starterApp.App />)
    await after(350)
    expect(alert()).toBe('Something went wrong.Try again')
  })
})

describe('mistakes', () => {
  test('a failure in an effect: no boundary sees it, and the page says “Loading” for ever', async () => {
    const { effectWrong, effectRight, bikes } = await load()
    const vitest = process.rawListeners('unhandledRejection')
    process.removeAllListeners('unhandledRejection')
    const unhandled: unknown[] = []
    process.on('unhandledRejection', (reason) => unhandled.push(reason))
    try {
      bikes.server.busyFor = 1
      await show(<effectWrong.StationPage code="1001" />)
      await after(5000)
      await new Promise((resolve) => setImmediate(resolve))
      expect(status()).toBe('Loading the station…')
      expect(alert()).toBeNull()
      expect(unhandled).toMatchObject([{ status: 503 }])
    } finally {
      process.removeAllListeners('unhandledRejection')
      for (const listener of vitest) process.on('unhandledRejection', listener as (...args: unknown[]) => void)
    }
    cleanup()
    bikes.server.busyFor = 1
    await show(<effectRight.StationPage code="1001" />)
    await after(350)
    expect(alert()).toBe('The bike server is busy, so this station could not be loaded. Wait a minute, then try again.')
  })

  test('“Something went wrong”: the message says neither what failed nor what to do', async () => {
    const { messageWrong, messageRight, bikes } = await load()
    await show(<messageWrong.Failed error={new bikes.HttpError(503)} onTryAgain={() => {}} />)
    expect(alert()).toBe('Something went wrong.Try again')
    cleanup()
    await show(<messageRight.Failed error={new bikes.HttpError(503)} onTryAgain={() => {}} />)
    expect(alert()).toBe('The bike server is busy, so this station could not be loaded. Wait a minute, then try again.Try again')
  })

  test('repeating what must happen once: a lost answer unlocks two bikes, unless every try has the same id', async () => {
    const { unlockWrong, unlockRight, unlock } = await load()
    await show(<unlockWrong.UnlockButton code="1001" />)
    await click('Unlock a bike')
    await after(2100) // 0.5 seconds, a wait of 1 second, then 0.5 seconds
    expect(status()).toBe('A bike is unlocked at station 1001.')
    expect(unlock.unlocked).toEqual(['1001', '1001'])
    const fresh = await load()
    cleanup()
    await show(<fresh.unlockRight.UnlockButton code="1001" />)
    await click('Unlock a bike')
    await after(2100)
    expect(status()).toBe('A bike is unlocked at station 1001.')
    expect(fresh.unlock.unlocked).toEqual(['1001'])
    void unlockRight
  })
})

describe('questions', () => {
  test('a cached promise that failed: Try again fails again at once, without asking the server', async () => {
    const { questionCache, bikes } = await load()
    bikes.server.busyFor = 1
    await show(<questionCache.StationPage code="1001" />)
    await after(350)
    await click('Try again')
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
    await after(1000)
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument()
    expect(bikes.server.requests).toBe(1)
  })

  test('retrying a 404 too: a station that has closed takes 3.9 seconds and 3 requests to say so', async () => {
    const { questionRetry, bikes } = await load()
    let settled = false
    const result = questionRetry.withRetries(() => bikes.fetchStation('1003')).catch((error: unknown) => error).finally(() => { settled = true })
    await after(3850)
    expect(settled).toBe(false)
    await after(100)
    expect(await result).toMatchObject({ status: 404 })
    expect(bikes.server.requests).toBe(3)
  })
})
