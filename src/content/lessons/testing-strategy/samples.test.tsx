import { createServer, type Server } from 'node:http'
import type { AddressInfo } from 'node:net'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest'
import { describeSample } from '@/test/describe-sample'
import { BookLane as FirstBookLane } from './samples/book-lane-1'
import { BookLane } from './samples/book-lane'
import { makeBooking } from './samples/make-booking'
import { answer as renamed, readBooking } from './samples/question-parse'
import { makeBooking as shared } from './samples/question-spot'

const withModule = (path: string, module: object, load: () => Promise<unknown>) => () => { vi.doMock(path, () => module); return load() }
const real = (load: () => Promise<unknown>) => () => { vi.doUnmock('./samples/price'); vi.doUnmock('./samples/book-lane'); return load() }

const answers = (body: unknown, status = 201) => vi.stubGlobal('fetch', async () => Response.json(body, { status }))

describe('the server renames price to priceCents', () => {
  beforeEach(() => () => { vi.unstubAllGlobals() })

  test('the first page asks for €NaN', async () => {
    answers({ lane: 4, priceCents: 1600 })
    render(<FirstBookLane />)
    await userEvent.click(screen.getByRole('button'))
    expect(await screen.findByRole('status')).toHaveTextContent('Lane 4 is yours. Pay €NaN')
  })

  test('the page with the schema says that it could not book', async () => {
    answers({ lane: 4, players: 2, priceCents: 1600 })
    render(<BookLane hour={16} />)
    await userEvent.click(screen.getByRole('button'))
    expect(await screen.findByRole('alert')).toBeVisible()
    expect(screen.queryByText(/NaN/)).not.toBeInTheDocument()
  })
})

describe('the check of the agreement, against a server that runs', () => {
  let server: Server, body: object
  beforeAll(async () => {
    server = createServer((request, response) => {
      let text = ''
      request.on('data', (part) => { text += part }).on('end', () => {
        response.writeHead(201, { 'content-type': 'application/json' }).end(JSON.stringify({ lane: 4, ...JSON.parse(text), ...body }))
      })
    })
    await new Promise<void>((ready) => server.listen(0, '127.0.0.1', ready))
    process.env.API_URL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  })
  afterAll(() => { server.close(); delete process.env.API_URL })

  describe('as agreed', () => {
    beforeAll(() => { body = { price: 1500 } })
    describeSample('contract', real(() => import('./samples/server.contract')), ['passes'])
    describeSample('recap', real(() => import('./samples/recap.contract')), ['passes', 'passes', 'passes'])
  })
  describe('renamed', () => {
    beforeAll(() => { body = { priceCents: 1500 } })
    describeSample('contract', real(() => import('./samples/server.contract')), ['fails'])
    describeSample('recap', real(() => import('./samples/recap.contract')), ['passes', 'passes', 'fails'])
  })
})

describe('the tests notice what is broken', () => {
  const late = { priceOf: (players: number, hour: number) => Math.max(players, 2) * (hour <= 17 ? 500 : 800) }
  describeSample('cheaper until 17:59, seen by the table', withModule('./samples/price', late, () => import('./samples/price.test')), ['passes', 'fails', 'fails', 'passes'])
  describeSample('and by the better test', withModule('./samples/price', late, () => import('./samples/mistake-coverage-right.test')), ['fails', 'fails'])
  describeSample('but not by the one that only runs the lines', withModule('./samples/price', late, () => import('./samples/mistake-coverage-wrong.test')), ['passes'])
  describeSample('and not by the test of the page', withModule('./samples/price', late, () => import('./samples/book-lane.test')), ['passes', 'passes'])
  describeSample('a page that does nothing', withModule('./samples/book-lane', { BookLane: () => <><label>Players <select><option>3</option></select></label><button>Book a lane</button></> }, () => import('./samples/book-lane.test')), ['fails', 'fails'])
})

describe('the questions', () => {
  test('parse names the field that is missing', () => {
    expect(() => readBooking(renamed)).toThrow(/price/)
    expect(readBooking({ lane: 4, price: 1600 })).toBe('Lane 4, €16.00')
    expect(readBooking({ lane: 4, price: 1600, shoes: 2 })).toBe('Lane 4, €16.00')
  })
  test('a shared object carries one test into the next', () => {
    shared({ players: 6 })
    expect(shared().players).toBe(6)
    makeBooking({ players: 6 })
    expect(makeBooking().players).toBe(2)
  })
})
