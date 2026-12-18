import { act, fireEvent, render, screen } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'

// Each test imports the samples again, so that the server's record starts empty.
async function load() {
  vi.resetModules()
  return {
    flights: await import('./samples/flights'),
    search1: await import('./samples/search-1'),
    search2: await import('./samples/search-2'),
    basic: await import('./samples/basic'),
    timeout: await import('./samples/timeout'),
    search: await import('./samples/search'),
    details: await import('./samples/details'),
    recap: await import('./samples/recap'),
    errorWrong: await import('./samples/mistake-error-wrong'),
    errorRight: await import('./samples/mistake-error-right'),
    sharedWrong: await import('./samples/mistake-shared-wrong'),
    sharedRight: await import('./samples/mistake-shared-right'),
    changeWrong: await import('./samples/mistake-change-wrong'),
    changeRight: await import('./samples/mistake-change-right'),
    passWrong: await import('./samples/mistake-pass-wrong'),
    passRight: await import('./samples/mistake-pass-right'),
    questionStrict: await import('./samples/question-strict'),
    questionShared: await import('./samples/question-shared'),
    starterApp: await import('./samples/challenge/starter/app'),
  }
}

beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] }))
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks() })

async function after(ms: number) {
  for (let left = ms; left > 0; left -= 50) await act(() => vi.advanceTimersByTimeAsync(Math.min(50, left)))
}
/** Types one letter after another, as a person does, with a little time between them. */
async function typeIn(text: string, gap = 100, from = 1) {
  const field = screen.getByRole('textbox', { name: 'Destination' }) as HTMLInputElement
  for (let i = from; i <= text.length; i++) {
    fireEvent.change(field, { target: { value: text.slice(0, i) } })
    await after(gap)
  }
}
const departures = () => screen.queryByRole('list', { name: 'Departures' })
const alerts = () => screen.queryAllByRole('alert').map((a) => a.textContent)

describe('the server', () => {
  test('it stops a search when its signal aborts, and rejects with the abort’s reason', async () => {
    const { flights } = await load()
    const controller = new AbortController()
    const search = flights.searchFlights('lis', { signal: controller.signal })
    controller.abort()
    await expect(search).rejects.toMatchObject({ name: 'AbortError' })
    expect(flights.server).toMatchObject({ started: ['lis'], stopped: ['lis'], finished: [] })
  })

  test('one letter takes 0.9 seconds, more letters 0.5, and a search without a match 5', async () => {
    const { flights } = await load()
    const answers: string[] = []
    for (const query of ['l', 'lis', 'xyz']) void flights.searchFlights(query).then(() => answers.push(query))
    await after(600)
    expect(answers).toEqual(['lis'])
    await after(400)
    expect(answers).toEqual(['lis', 'l'])
    await after(4100)
    expect(answers).toEqual(['lis', 'l', 'xyz'])
  })
})

describe('the problem', () => {
  test('1: ignoring old answers shows the right flights, but every search runs to the end', async () => {
    const { flights, search1 } = await load()
    render(<search1.DepartureSearch />)
    await typeIn('lisbon')
    await after(1000)
    expect(departures()).toHaveTextContent('Lisbon')
    expect(flights.server.started).toEqual(['l', 'li', 'lis', 'lisb', 'lisbo', 'lisbon'])
    expect(flights.server.finished).toHaveLength(6)
    expect(flights.server.stopped).toEqual([])
  })

  test('2: waiting for a pause sends fewer searches, but a search started before the next pause still runs', async () => {
    const { flights, search2 } = await load()
    render(<search2.DepartureSearch />)
    await typeIn('lis')
    await after(400)
    await typeIn('lisbon', 100, 4)
    await after(1000)
    expect(flights.server.started).toEqual(['lis', 'lisbon'])
    expect(flights.server.finished).toEqual(['lis', 'lisbon'])
  })
})

describe('implementations', () => {
  test('basic: each new letter stops the search before it', async () => {
    const { flights, basic } = await load()
    render(<basic.DepartureSearch />)
    await typeIn('lon')
    await after(600)
    expect(flights.server.stopped).toEqual(['l', 'lo'])
    expect(flights.server.finished).toEqual(['lon'])
    expect(departures()).toHaveTextContent('London Heathrow')
  })

  test('improved: a search that takes too long is stopped, and the page says so', async () => {
    vi.useRealTimers()
    const { flights, timeout } = await load()
    render(<timeout.DepartureSearch giveUpAfter={100} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Destination' }), { target: { value: 'xyz' } })
    await act(() => new Promise((resolve) => setTimeout(resolve, 250)))
    expect(alerts()).toEqual(['The airport’s system is slow. Try again in a moment.'])
    expect(flights.server.stopped).toEqual(['xyz'])
  })

  test('recommended: searching, then the departures; no message for the searches it stops', async () => {
    const { flights, search } = await load()
    render(<search.DepartureSearch />)
    await typeIn('lo')
    expect(screen.getByRole('status')).toHaveTextContent('Searching…')
    await after(600)
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    expect(departures()).toHaveTextContent('Los Angeles')
    expect(flights.server.stopped).toEqual(['l'])
    expect(alerts()).toEqual([])
  })

  test('recommended: a server that fails gives a message; closing the search stops its request', async () => {
    const { flights, search } = await load()
    flights.server.down = true
    const { unmount } = render(<search.DepartureSearch />)
    await typeIn('o')
    await after(200)
    expect(alerts()).toEqual(['The departures could not be loaded.'])
    flights.server.down = false
    await typeIn('os')
    unmount()
    expect(flights.server.stopped).toEqual(['os'])
  })

  test('real world: choosing another flight stops the status of the last one', async () => {
    const { flights, details } = await load()
    const { unmount } = render(<details.FlightStatus />)
    fireEvent.click(screen.getByRole('button', { name: 'BA117' }))
    await after(100)
    fireEvent.click(screen.getByRole('button', { name: 'TP431' }))
    await after(400)
    expect(screen.getByRole('status')).toHaveTextContent('TP431: boarding')
    expect(flights.server.stopped).toEqual(['status BA117'])
    fireEvent.click(screen.getByRole('button', { name: 'BA117' }))
    unmount()
    expect(flights.server.stopped).toEqual(['status BA117', 'status BA117'])
  })

  test('the recap stops each search before the next', async () => {
    const { flights, recap } = await load()
    render(<recap.DepartureSearch />)
    await typeIn('oslo')
    await after(600)
    expect(flights.server.stopped).toEqual(['o', 'os', 'osl'])
    expect(departures()).toHaveTextContent('Oslo')
  })

  test('the starter of the challenge runs in the playground', async () => {
    const { starterApp } = await load()
    render(<starterApp.App />)
    await typeIn('lis')
    await after(600)
    expect(departures()).toHaveTextContent('Lisbon')
  })
})

describe('mistakes', () => {
  test('an abort shown as an error: the page says something failed while the person types', async () => {
    const { errorWrong, errorRight } = await load()
    const wrong = render(<errorWrong.DepartureSearch />)
    await typeIn('li')
    expect(alerts()).toEqual(['The departures could not be loaded.'])
    await after(600)
    wrong.unmount()
    render(<errorRight.DepartureSearch />)
    await typeIn('ly')
    expect(alerts()).toEqual([])
  })

  test('one controller for every request: after the first abort, nothing loads again', async () => {
    const { flights, sharedWrong, sharedRight } = await load()
    render(<sharedWrong.DepartureSearch />)
    await typeIn('lis')
    await after(1000)
    expect(departures()).toBeNull()
    expect(flights.server.finished).toEqual([])
    render(<sharedRight.DepartureSearch />)
    fireEvent.change(screen.getAllByRole('textbox', { name: 'Destination' })[1]!, { target: { value: 'lyon' } })
    await after(600)
    expect(screen.getAllByRole('list', { name: 'Departures' })[0]).toHaveTextContent('Lyon')
  })

  test('cancelling a change: the page says “Not saved” although the server kept it', async () => {
    const { flights, changeWrong, changeRight } = await load()
    const { unmount } = render(<changeWrong.AlertButton flight="TP431" />)
    fireEvent.click(screen.getByRole('button', { name: 'Tell me when it boards' }))
    await after(200)
    unmount()
    expect(flights.server.alerts).toEqual(['TP431'])
    render(<changeRight.AlertButton flight="SK311" />)
    fireEvent.click(screen.getByRole('button', { name: 'Tell me when it boards' }))
    await after(450)
    expect(screen.getByRole('status')).toHaveTextContent('We will tell you when SK311 boards.')
  })

  test('a function that does not pass the signal on: the server keeps working', async () => {
    const { flights, passWrong, passRight } = await load()
    render(<passWrong.DepartureSearch />)
    await typeIn('lo')
    await after(800)
    expect(flights.server.stopped).toEqual([])
    expect(flights.server.finished).toEqual(['lo', 'l'])
    render(<passRight.DepartureSearch />)
    const field = screen.getAllByRole('textbox', { name: 'Destination' })[1]!
    fireEvent.change(field, { target: { value: 'o' } })
    await after(100)
    fireEvent.change(field, { target: { value: 'os' } })
    await after(600)
    expect(flights.server.stopped).toEqual(['o'])
  })
})

describe('questions', () => {
  test('strict mode: two searches start and one is stopped, before anyone types', async () => {
    const { flights, questionStrict } = await load()
    render(<StrictMode><questionStrict.DepartureSearch initial="lon" /></StrictMode>)
    await after(600)
    expect(flights.server.started).toEqual(['lon', 'lon'])
    expect(flights.server.stopped).toEqual(['lon'])
    expect(flights.server.finished).toEqual(['lon'])
  })

  test('shared: the controller on line 4 is aborted once, and stays aborted', async () => {
    const { flights, questionShared } = await load()
    render(<questionShared.DepartureSearch />)
    await typeIn('lo')
    await after(1000)
    expect(flights.server.finished).toEqual([])
  })
})
