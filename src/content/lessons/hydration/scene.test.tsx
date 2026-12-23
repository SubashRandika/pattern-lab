import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { logRuns, takeRuns } from '@/test/run-log'
import { hydrate, later, serverHtml } from './hydrate-page'
import TonightPage from './samples/tonight-page'
import { scene } from './scene'

vi.mock('react/jsx-dev-runtime', (original) => logRuns(original))
vi.mock('react/jsx-runtime', (original) => logRuns(original))

beforeEach(() => void vi.useFakeTimers({ toFake: ['Date'] }))
afterEach(() => void vi.useRealTimers())

const claimed = (...ids: string[]) => ids.flatMap((id) => scene.steps.find((s) => s.id === id)!.runs ?? [])
/** Waits in small tasks, so that it sees the page before React goes on to the next piece. */
const firstRuns = () => new Promise<string[]>((done) => {
  const { port1, port2 } = new MessageChannel()
  port1.onmessage = () => {
    const runs = takeRuns()
    if (runs.length === 0) return port2.postMessage(0)
    port1.close()
    done(runs)
  }
  port2.postMessage(0)
})

test('the page comes first, and a click brings the form before the map', async () => {
  const html = await serverHtml(<TonightPage />)
  for (const text of ['Opens tonight', 'Looking', 'Seats']) expect(html).toContain(text)
  takeRuns()

  const { host, errors, end } = hydrate(html, <TonightPage />)
  expect(host).toHaveTextContent('Opens tonight')
  expect(await firstRuns()).toEqual(claimed('page'))

  const [, more] = host.querySelectorAll('button')
  more!.click()
  expect(takeRuns()).toEqual(claimed('time', 'click'))
  expect(host).toHaveTextContent('Opens in 3 hours')
  await later()
  expect(takeRuns()).toEqual(claimed('answer', 'map'))
  expect(host).toHaveTextContent('Seats: 2')
  expect(errors).toEqual([])
  end()
})

test('without a click, the map comes before the form', async () => {
  const html = await serverHtml(<TonightPage />)
  takeRuns()
  const { end } = hydrate(html, <TonightPage />)
  await later()
  const runs = takeRuns()
  expect(runs.filter((name) => name === 'SkyMap' || name === 'BookingForm')).toEqual(['SkyMap', 'BookingForm'])
  end()
})

test('only the HTML claims that nothing runs', () => expect(scene.steps.filter((s) => !s.runs).map((s) => s.id)).toEqual(['html']))
