import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { resolve } from 'node:path'
import { expect, test } from '@playwright/test'
import { runSamples, samplePage } from './sample-helpers'

// The Playwright samples of the lesson run here as they are written, against a small app with a server of its own.

// Each test starts Playwright and a browser several times: up to 46 s alone, and more than three times as long beside the whole suite.
test.describe.configure({ mode: 'serial', timeout: 180_000 })
const samples = resolve('src/content/lessons/testing-strategy/samples')
const app = (change?: Record<string, [string, string]>) => samplePage(samples, `import { createRoot } from 'react-dom/client'; import { BookLane } from './book-lane'
  const hour = new URLSearchParams(location.search).get('hour') ?? 16
  createRoot(document.getElementById('root')).render(<BookLane hour={Number(hour)} />)`, change)

let page = '', price = 'price', bookings: string[] = [], server: Server
test.beforeAll(async () => {
  server = createServer((request, response) => {
    if (request.url === '/api/bookings') {
      let text = ''
      request.on('data', (part) => { text += part }).on('end', () => {
        const { players } = JSON.parse(text) as { players: number }
        bookings.push(`Lane 4, ${players} players`)
        response.writeHead(201, { 'content-type': 'application/json' }).end(JSON.stringify({ lane: 4, players, [price]: players * 500 }))
      })
    } else if (request.url === '/my-bookings') {
      response.setHeader('content-type', 'text/html').end(`<!doctype html><title>My bookings</title><ul>${bookings.map((booking) => `<li>${booking}</li>`).join('')}</ul>`)
    } else if (request.url === '/' || request.url?.startsWith('/?')) response.setHeader('content-type', 'text/html; charset=utf-8').end(page)
    else response.writeHead(404).end()
  })
  await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready))
})
test.afterAll(() => { server.close() })

const run = (html: string, file: string) => {
  page = html
  bookings = []
  return runSamples(samples, `http://127.0.0.1:${(server.address() as AddressInfo).port}`, [file])
}
const journey = 'journey: a visitor books a lane, and finds the booking'

test('the journey notices a wrong address and a new name, and not a rule that is one hour late', async () => {
  expect(await run(await app(), 'journey')).toEqual({ [journey]: true })
  expect(await run(await app({ 'booking.ts': ["'/api/bookings'", "'/api/booking'"] }), 'journey')).toEqual({ [journey]: false })
  price = 'priceCents'
  expect(await run(await app(), 'journey')).toEqual({ [journey]: false })
  price = 'price'
  expect(await run(await app({ 'price.ts': ['hour < 17', 'hour <= 17'] }), 'journey')).toEqual({ [journey]: true })
})

test('a browser test for each price finds the late rule too', async () => {
  expect(Object.values(await run(await app(), 'mistake-browser-wrong'))).toEqual([true, true, true, true])
  expect(Object.values(await run(await app({ 'price.ts': ['hour < 17', 'hour <= 17'] }), 'mistake-browser-wrong'))).toEqual([false, true, false, true])
})
