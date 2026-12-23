import { Suspense, type ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { hydrate, later, serverHtml } from './hydrate-page'
import { Countdown } from './samples/countdown'
import { Countdown as Countdown1 } from './samples/countdown-1'
import { Countdown as Countdown2 } from './samples/countdown-2'
import { Rules as NestingRight } from './samples/mistake-nesting-right'
import { Rules as NestingWrong } from './samples/mistake-nesting-wrong'
import { TalkTonight as OffRight } from './samples/mistake-off-right'
import { TalkTonight as OffWrong } from './samples/mistake-off-wrong'
import { Countdown as SilenceRight } from './samples/mistake-silence-right'
import { Countdown as SilenceWrong } from './samples/mistake-silence-wrong'
import { DoorsOpen as ZoneRight } from './samples/mistake-zone-right'
import { DoorsOpen as ZoneWrong } from './samples/mistake-zone-wrong'
import { Visit } from './samples/question-line'
import { OpeningTime } from './samples/recap'
import { YourTime } from './samples/your-time'

// The same samples were hydrated in a Next.js build, in Edge, with another clock and time zone: see D-105.
const opens = '2026-12-23T21:00:00Z'
const zone = process.env.TZ
let said: string

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  process.env.TZ = 'UTC'
  said = ''
  vi.spyOn(console, 'error').mockImplementation((...words) => void (said += words.join(' ')))
})
afterEach(() => {
  vi.useRealTimers()
  if (zone === undefined) delete process.env.TZ
  else process.env.TZ = zone
})

/** A visitor in Tokyo types before React arrives. `kept` says whether the field and its text are still there afterwards. */
async function visit(part: ReactNode) {
  const page = <main><input aria-label="Name" />{part}</main>
  const html = await serverHtml(page)
  process.env.TZ = 'Asia/Tokyo'
  const { host, errors, end } = hydrate(html, page)
  host.querySelector('input')!.value = 'Yuki'
  const first = host.textContent
  await later()
  const result = { first, then: host.textContent, kept: host.querySelector('input')!.value === 'Yuki', errors: errors.length, html: host.innerHTML }
  end()
  return result
}
const failed = { kept: false, errors: 1 }
const fine = { kept: true, errors: 0 }

describe('the problem', () => {
  test('1: two clocks, and the page is made again', async () =>
    expect(await visit(<Countdown1 opens={opens} />)).toMatchObject({ first: 'Opens in 9 hours', then: 'Opens in 3 hours', ...failed }))
  test('2: asking for the window is a difference too', async () =>
    expect(await visit(<Countdown2 opens={opens} />)).toMatchObject({ first: 'Opens tonight', then: 'Opens in 3 hours', ...failed }))
  test('inside Suspense, the rest of the page is left alone', async () =>
    expect(await visit(<Suspense><Countdown1 opens={opens} /></Suspense>)).toMatchObject({ then: 'Opens in 3 hours', kept: true, errors: 1 }))
})

describe('implementations', () => {
  test('the countdown agrees first, and then counts', async () => {
    expect(await visit(<Countdown opens={opens} />)).toMatchObject({ first: 'Opens tonight', then: 'Opens in 3 hours', ...fine })
    expect(await visit(<Countdown opens="2026-12-23T17:00:00Z" />)).toMatchObject({ then: 'Open now' })
  })
  test('your time: the server sends the fallback, the browser the hour in Tokyo', async () => {
    const result = await visit(<YourTime opens={opens} />)
    expect(result).toMatchObject({ first: '21:00, island time', ...fine })
    expect(result.then).toMatch(/^0?6:00.*, your time$/)
  })
  test('recap', async () => {
    const result = await visit(<OpeningTime opens={opens} />)
    expect(result).toMatchObject({ first: 'Opens tonight', ...fine })
    expect(result.then).toMatch(/6:00:00/)
  })
})

describe('mistakes', () => {
  test('silence: the wrong hours stay', async () => {
    expect(await visit(<SilenceWrong opens={opens} />)).toMatchObject({ then: 'Opens in 9 hours', ...fine })
    expect(await visit(<SilenceRight opens={opens} />)).toMatchObject({ first: 'Opens tonight', then: 'Opens in 3 hours', ...fine })
  })
  test('zone: the hour of the visitor, or of the island', async () => {
    const wrong = await visit(<ZoneWrong opens={opens} />)
    expect(wrong).toMatchObject(failed)
    expect(wrong.then).toMatch(/6:00:00/)
    expect(await visit(<ZoneRight opens={opens} />)).toMatchObject({ first: 'The doors open at 21:00', then: 'The doors open at 21:00', ...fine })
  })
  test('off: the server sends no talk, or everything but the time', async () => {
    expect(await visit(<OffWrong starts={opens} />)).toMatchObject({ first: 'Loading…', ...fine })
    const right = await visit(<OffRight starts={opens} />)
    expect(right).toMatchObject(fine)
    expect(right.first).toContain('Saturn and its rings')
    expect(right.first).toContain('After dark')
    expect(right.then).toMatch(/6:00:00.*, your time/)
  })
  test('nesting: the browser moves the list, and React makes the page again', async () => {
    expect(await visit(<NestingWrong />)).toMatchObject(failed)
    expect(said).toContain('cannot be a')
    expect(await visit(<NestingRight />)).toMatchObject(fine)
  })
})

describe('questions', () => {
  test('class: the one from the server stays, and React says so in development', async () => {
    const Sky = () => <p className={new Date().getHours() < 6 ? 'night' : 'day'}>The sky above you</p>
    const result = await visit(<Sky />)
    expect(result).toMatchObject(fine)
    expect(result.html).toContain('class="day"')
    expect(said).toContain('didn\'t match')
  })
  test('line: the width of the window differs', async () => {
    const wide = globalThis.innerWidth
    const page = <Visit name="Yuki" />
    vi.stubGlobal('innerWidth', undefined)
    const html = await serverHtml(page)
    vi.stubGlobal('innerWidth', wide)
    const { host, errors, end } = hydrate(html, page)
    await later()
    expect(html).toContain('Main dome')
    expect(host).toHaveTextContent('All domes')
    expect(errors).toHaveLength(1)
    end()
  })
})
