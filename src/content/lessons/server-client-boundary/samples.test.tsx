import { fireEvent, render, screen } from '@testing-library/react'
import type { ComponentType, ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { renderServer } from '@/test/render-server'
import { ArrivalList } from './samples/arrival-list'
import { getArrivals } from './samples/arrivals'
import CheckIn1 from './samples/check-in-1'
import CheckIn2 from './samples/check-in-2'
import CheckInPage from './samples/check-in-page'
import { CopyButton } from './samples/copy-button'
import { FloorFilter } from './samples/floor-filter'
import { findGuests } from './samples/guests'
import FunctionRight from './samples/mistake-function-right'
import FunctionWrong from './samples/mistake-function-wrong'
import { GuestCard as HiddenRight } from './samples/mistake-hidden-right'
import { GuestCard as HiddenWrong } from './samples/mistake-hidden-wrong'
import { BusTimes as SecretRight } from './samples/mistake-secret-right'
import { BusTimes as SecretWrong } from './samples/mistake-secret-wrong'
import TypeRight from './samples/mistake-type-right'
import TypeWrong from './samples/mistake-type-wrong'
import { PriceTag } from './samples/price-tag'
import StayPage from './samples/question-class'
import * as spread from './samples/question-spread'
import { received } from './samples/received-2'
import Recap from './samples/recap'
import RoomsPage from './samples/rooms-page'
import { ShowWhen } from './samples/show-when'
import { StayPrice } from './samples/stay-price'

// What Next.js does, such as stopping a build at 'server-only', was checked in real builds: see D-102.
beforeEach(() => vi.stubEnv('BUS_KEY', 'bus-secret'))
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

const passport = 'X4471902'
/** Runs a page on the server, and shows in the browser what arrived. */
async function visit(page: ReactNode, client: Record<string, unknown> = {}) {
  const { payload, errors, page: read } = await renderServer(page, client)
  expect(errors).toEqual([])
  const { container } = render(await read())
  return { payload, container }
}

describe('the problem', () => {
  test('1: as a Server Component, the list sends only what it shows', async () => {
    const { payload } = await visit(<CheckIn1 />)
    expect(screen.getByText('Ada Moreau, room 12')).toBeInTheDocument()
    expect(payload).not.toContain(passport)
  })
  test('2 and 3: the search needs a client part, and the whole records go with it', async () => {
    const { payload, container } = await visit(<CheckIn2 />, { ArrivalList })
    expect(container).not.toHaveTextContent(passport)
    for (const guest of received) for (const value of [guest.passport, guest.note, guest.arrives.toISOString()]) expect(payload).toContain(value)
    expect(received).toEqual(await findGuests())
  })
})

describe('implementations', () => {
  test('basic: four fields leave the database', async () => {
    for (const arrival of await getArrivals()) expect(Object.keys(arrival)).toEqual(['id', 'name', 'room', 'arrives'])
  })
  test.each([['recommended', CheckInPage], ['recap', Recap]])('%s: the search works, and nothing private is sent', async (_, Page) => {
    const { payload } = await visit(<Page />, { ArrivalList })
    expect(payload).not.toContain(passport)
    expect(payload).not.toContain('Paid late')
    // The date crossed as a date.
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Ada Moreau, room 12, 17:30', 'Tomás Vidal, room 7, 20:00'])
    fireEvent.change(screen.getByRole('textbox', { name: 'Find a guest' }), { target: { value: 'ada' } })
    expect(screen.getAllByRole('listitem')).toHaveLength(1)
  })
  test('real world: the filter shows cards that the server has made, and all of them are sent', async () => {
    const { payload } = await visit(<RoomsPage />, { FloorFilter })
    expect(screen.getByRole('heading', { name: 'Room 7' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Floor 2' }))
    expect(screen.queryByRole('heading', { name: 'Room 7' })).not.toBeInTheDocument()
    expect(screen.getByText('8 beds. Large window to the sea.')).toBeInTheDocument()
    for (const text of ['Quiet, to the garden', 'Large window to the sea']) expect(payload).toContain(text)
  })
})

describe('what crosses', () => {
  const Show: ComponentType<{ value: unknown }> = () => null
  const send = async (value: unknown) => {
    const { errors, page } = await renderServer(<Show value={value} />, { Show })
    if (errors.length > 0) return errors[0]
    return ((await page()) as { props: { value: unknown } }).props.value
  }
  test.each([['a date', new Date(0)], ['a map', new Map([['a', 1]])], ['a set', new Set([1])], ['undefined', undefined], ['an object', { a: [1, 'b', null] }]])('%s arrives as it is', async (_, value) => {
    expect(await send(value)).toEqual(value)
  })
  test('a promise arrives as a promise', async () => {
    expect(await (await send(Promise.resolve('later')))).toBe('later')
  })
  test('a URL arrives as text', async () => expect(await send(new URL('https://hostel.example/rooms'))).toBe('https://hostel.example/rooms'))
  test('an error arrives without its message', async () => {
    const error = (await send(new Error('table guests: no such column'))) as Error
    expect(error).toBeInstanceOf(Error)
    expect(error.message).not.toContain('guests')
  })
  test('functions, instances of a class and patterns do not', async () => {
    expect(await send(() => 1)).toContain('Functions cannot be passed directly to Client Components')
    for (const value of [new (class Money {})(), /a/]) expect(await send(value)).toContain('Only plain objects')
  })
})

describe('mistakes', () => {
  test('type: the type hides the passport from TypeScript, not from the visitor', async () => {
    expect((await renderServer(<TypeWrong />, { ArrivalList })).payload).toContain(passport)
    expect((await renderServer(<TypeRight />, { ArrivalList })).payload).not.toContain(passport)
  })
  test('hidden: what a client part hides was sent', async () => {
    const [guest] = await findGuests()
    const wrong = await visit(<HiddenWrong guest={guest!} staff={false} />, { ShowWhen })
    expect(wrong.container).not.toHaveTextContent('Passport')
    expect(wrong.payload).toContain(passport)
    expect((await visit(<HiddenRight guest={guest!} staff={false} />)).payload).not.toContain(passport)
    for (const Card of [HiddenWrong, HiddenRight]) expect((await visit(<Card guest={guest!} staff />, { ShowWhen })).container).toHaveTextContent(`Passport ${passport}`)
  })
  test('function: the format cannot cross, its result can', async () => {
    expect((await renderServer(<FunctionWrong />, { PriceTag })).errors[0]).toContain('Functions cannot be passed directly to Client Components')
    await visit(<FunctionRight />, { CopyButton })
    expect(screen.getByRole('button', { name: 'Copy €28.50' })).toBeInTheDocument()
  })
  test('secret: the HTML holds the key, or only the times', async () => {
    expect(renderToString(<SecretWrong />)).toContain('key=bus-secret')
    const asked = vi.fn(async () => Response.json(['17:40', '18:10']))
    vi.stubGlobal('fetch', asked)
    const { payload } = await visit(<SecretRight />)
    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['17:40', '18:10'])
    expect(asked).toHaveBeenCalledWith('https://bus.example/harbour', { headers: { Authorization: 'Bearer bus-secret' } })
    expect(payload).not.toContain('bus-secret')
  })
})

describe('questions', () => {
  test('class: the server refuses the instance', async () => {
    expect((await renderServer(<StayPage />, { StayPrice })).errors[0]).toContain('Only plain objects, and a few built-ins, can be passed to Client Components')
  })
  test('spread: every field is still there', async () => {
    expect((await spread.getArrivals())[0]).toMatchObject({ label: 'Ada Moreau, room 12', passport })
  })
})
