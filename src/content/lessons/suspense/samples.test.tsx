import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import type { ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

// Each test imports the samples again, so that the data modules start with an empty cache.
async function load() {
  vi.resetModules()
  return {
    walk: await import('./samples/walk'),
    walk1: await import('./samples/walk-1'),
    walk2: await import('./samples/walk-2'),
    basic: await import('./samples/basic'),
    nested: await import('./samples/nested'),
    recap: await import('./samples/recap'),
    mail: await import('./samples/mail'),
    promiseWrong: await import('./samples/mistake-promise-wrong'),
    promiseRight: await import('./samples/mistake-promise-right'),
    insideWrong: await import('./samples/mistake-inside-wrong'),
    insideRight: await import('./samples/mistake-inside-right'),
    waitWrong: await import('./samples/mistake-wait-wrong'),
    waitRight: await import('./samples/mistake-wait-right'),
    everyWrong: await import('./samples/mistake-every-wrong'),
    everyRight: await import('./samples/mistake-every-right'),
    questionNested: await import('./samples/question-nested'),
    questionPromise: await import('./samples/question-promise'),
    starterApp: await import('./samples/challenge/starter/app'),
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

const status = () => screen.queryAllByRole('status').map((s) => s.textContent)
const route = () => screen.queryByText(/of climbing/)
const weather = () => screen.queryByText(/^Weather on top/)
const reports = () => screen.queryByRole('list', { name: 'Reports' })

describe('the main example', () => {
  test('the title at once, then route and weather together, then the reports', async () => {
    const { walk } = await load()
    await show(<walk.WalkPage />)
    expect(screen.getByRole('heading', { name: 'Ben Nevis' })).toBeInTheDocument()
    expect(status()).toEqual(['Loading the walk…'])

    await after(700) // the route has arrived, the weather has not
    expect(route()).toBeNull()
    expect(status()).toEqual(['Loading the walk…'])

    await after(300) // the weather has arrived
    expect(route()).toHaveTextContent('17 km, 1,350 m of climbing, from Glen Nevis')
    expect(weather()).toHaveTextContent('Weather on top: low cloud, wind 40 km/h')
    expect(reports()).toBeNull()
    expect(status()).toEqual(['Loading reports…'])

    await after(1100)
    expect(reports()).toHaveTextContent('Ana: Clear path to the top')
    expect(status()).toEqual([])
  })

  test('another walk shows its loading message, not the last walk; a walk seen before appears at once', async () => {
    const { walk } = await load()
    await show(<walk.WalkPage />)
    await after(2100)
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Snowdon' })) })
    expect(screen.getByRole('heading', { name: 'Snowdon' })).toBeInTheDocument()
    expect(route()).toBeNull()
    expect(status()).toEqual(['Loading the walk…'])
    await after(2100)
    expect(route()).toHaveTextContent('from Llanberis')

    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Ben Nevis' })) })
    expect(route()).toHaveTextContent('from Glen Nevis')
    expect(reports()).toHaveTextContent('Ana: Clear path to the top')
    expect(status()).toEqual([])
  })

  test('the click starts all three loads, so another walk is complete after the slowest one', async () => {
    const { walk } = await load()
    await show(<walk.WalkPage />)
    await after(2100)
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Scafell Pike' })) })
    await after(2100)
    expect(reports()).toHaveTextContent('Sam: Loose stones near the top')
  })
})

describe('the problem', () => {
  test('1: each part loads in an effect, so three messages show, and the parts appear one by one', async () => {
    const { walk1 } = await load()
    await show(<walk1.WalkPage walk="Ben Nevis" />)
    expect(status()).toEqual(['Loading the route…', 'Loading the weather…', 'Loading reports…'])
    await after(700)
    expect(route()).toHaveTextContent('from Glen Nevis')
    expect(weather()).toBeNull()
    expect(status()).toEqual(['Loading the weather…', 'Loading reports…'])
    await after(1400)
    expect(reports()).not.toBeNull()
  })

  test('2: one effect for the whole page waits for the slowest part', async () => {
    const { walk2 } = await load()
    await show(<walk2.WalkPage walk="Ben Nevis" />)
    await after(1500)
    expect(route()).toBeNull()
    expect(status()).toEqual(['Loading the walk…'])
    await after(600)
    expect(route()).not.toBeNull()
    expect(reports()).not.toBeNull()
  })
})

describe('implementations', () => {
  test('basic: the title at once, a loading message, then the route', async () => {
    const { basic } = await load()
    await show(<basic.RoutePage walk="Snowdon" />)
    expect(screen.getByRole('heading', { name: 'Snowdon' })).toBeInTheDocument()
    expect(status()).toEqual(['Loading the route…'])
    await after(650)
    expect(route()).toHaveTextContent('from Llanberis')
    expect(status()).toEqual([])
  })

  test('nested: route and weather together, the reports later', async () => {
    const { nested } = await load()
    await show(<nested.WalkPage walk="Snowdon" />)
    await after(700)
    expect(route()).toBeNull()
    await after(300)
    expect(route()).not.toBeNull()
    expect(weather()).not.toBeNull()
    expect(status()).toEqual(['Loading reports…'])
    await after(1100)
    expect(reports()).toHaveTextContent('Priya: Busy at the café')
  })

  test('real world: the folders, then the list, then the open message, each in the place it keeps', async () => {
    const { mail } = await load()
    await show(<mail.Mailbox />)
    expect(status()).toEqual(['Loading folders…', 'Loading messages…', 'Loading the message…'])
    await after(350)
    expect(screen.getByRole('list', { name: 'Folders' })).toHaveTextContent('Inbox')
    expect(status()).toEqual(['Loading messages…', 'Loading the message…'])
    await after(500)
    expect(screen.getByRole('list', { name: 'Messages' })).toHaveTextContent('Hut booking confirmed')
    await after(700)
    expect(screen.getByRole('article')).toHaveTextContent('Your beds for Saturday are booked.')
    expect(status()).toEqual([])
  })

  test('the recap shows the title, then route and weather, then the reports', async () => {
    const { recap } = await load()
    await show(<recap.WalkPage walk="Scafell Pike" />)
    expect(screen.getByRole('heading', { name: 'Scafell Pike' })).toBeInTheDocument()
    await after(1000)
    expect(route()).toHaveTextContent('from Wasdale Head')
    expect(status()).toEqual(['Loading reports…'])
    await after(1100)
    expect(reports()).not.toBeNull()
  })

  test('the starter of the challenge runs in the playground, with slow data', async () => {
    const { starterApp } = await load()
    await show(<starterApp.App />)
    await after(2100)
    expect(screen.getByRole('heading', { name: 'Ben Nevis' })).toBeInTheDocument()
    expect(screen.getByRole('list', { name: 'Reports' })).toBeInTheDocument()
  })
})

describe('mistakes', () => {
  test('a promise made while rendering: the page never leaves its loading message', async () => {
    const { promiseWrong, promiseRight } = await load()
    await show(<promiseWrong.RoutePage walk="Ben Nevis" />)
    await after(3000)
    expect(route()).toBeNull()
    expect(status()).toEqual(['Loading the route…'])
    cleanup()
    await show(<promiseRight.RoutePage walk="Ben Nevis" />)
    await after(650)
    expect(route()).not.toBeNull()
  })

  test('a boundary inside the part that waits: the reports hide the route and the weather', async () => {
    const { insideWrong, insideRight } = await load()
    await show(<insideWrong.WalkPage walk="Ben Nevis" />)
    await after(1000)
    expect(route()).toBeNull()
    expect(status()).toEqual(['Loading the walk…'])
    await after(1100)
    expect(route()).not.toBeNull()
    cleanup()
    await show(<insideRight.WalkPage walk="Snowdon" />)
    await after(1000)
    expect(route()).not.toBeNull()
    expect(status()).toEqual(['Loading reports…'])
  })

  test('loads that wait for each other: after a switch, the reports take 3.5 seconds instead of 2', async () => {
    const { waitWrong, waitRight } = await load()
    for (const [Page, slowest] of [[waitWrong.WalkPage, 3500], [waitRight.WalkPage, 2000]] as const) {
      cleanup()
      await show(<Page />)
      await after(2100)
      await act(async () => { fireEvent.click(screen.getByRole('button', { name: Page === waitWrong.WalkPage ? 'Snowdon' : 'Scafell Pike' })) })
      await after(slowest - 100)
      expect(reports()).toBeNull()
      await after(200)
      expect(reports()).not.toBeNull()
    }
  })

  test('a boundary for every part: three messages, and the page changes three times', async () => {
    const { everyWrong, everyRight } = await load()
    await show(<everyWrong.WalkPage walk="Ben Nevis" />)
    expect(status()).toHaveLength(3)
    await after(700)
    expect(route()).not.toBeNull()
    expect(weather()).toBeNull()
    cleanup()
    await show(<everyRight.WalkPage walk="Snowdon" />)
    expect(status()).toHaveLength(1)
    await after(700)
    expect(route()).toBeNull()
  })
})

describe('questions', () => {
  test('nested: after one second, only the title and the outer loading message, although the reviews have arrived', async () => {
    const { questionNested } = await load()
    await show(<questionNested.HutPage />)
    await after(1000)
    expect(screen.getByRole('heading', { name: 'Lairig Hut' })).toBeInTheDocument()
    expect(status()).toEqual(['Loading the hut…'])
    expect(screen.queryByText(/Reviews/)).toBeNull()
    await after(600)
    expect(screen.getByText('Beds: 8')).toBeInTheDocument()
    expect(screen.getByText('Reviews: 4.5 stars')).toBeInTheDocument()
  })

  test('the promise made on line 5 keeps the page loading', async () => {
    const { questionPromise } = await load()
    await show(<questionPromise.Forecast place="Glencoe" />)
    await after(3000)
    expect(status()).toEqual(['Loading the forecast…'])
  })
})
