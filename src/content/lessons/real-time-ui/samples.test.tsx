import { act, fireEvent, render, renderHook, screen } from '@testing-library/react'
import { createElement, StrictMode, type ReactNode } from 'react'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { App } from './samples/app'
import { createKitchen, type Kitchen, type Order } from './samples/kitchen'
import { mergeOrders } from './samples/merge-orders'
import { OrderList as AloudRight } from './samples/mistake-aloud-right'
import { OrderList as AloudWrong } from './samples/mistake-aloud-wrong'
import { useMessages as useFramesRight } from './samples/mistake-frames-right'
import { useMessages as useFramesWrong } from './samples/mistake-frames-wrong'
import { ConnectionLine as LiveRight } from './samples/mistake-live-right'
import { ConnectionLine as LiveWrong } from './samples/mistake-live-wrong'
import { KitchenHeader as ManyRight } from './samples/mistake-many-right'
import { KitchenHeader as ManyWrong } from './samples/mistake-many-wrong'
import { SoupOfTheDay as MenuRight } from './samples/mistake-menu-right'
import { SoupOfTheDay as MenuWrong } from './samples/mistake-menu-wrong'
import { OrderList as MovesRight } from './samples/mistake-moves-right'
import { OrderList as MovesWrong } from './samples/mistake-moves-wrong'
import { kitchen as events } from './samples/order-events'
import { useOrders as useOrders1 } from './samples/orders-1'
import { useOrders as useOrders2 } from './samples/orders-2'
import { useOrders as useSpot } from './samples/question-spot'
import { useOrders as useReadAgain } from './samples/read-again'
import { useOrders as useRecap } from './samples/recap'
import { useOrders } from './samples/use-orders'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))
const strict = { wrapper: ({ children }: { children: ReactNode }) => createElement(StrictMode, null, children) }
const order = (id: number, change: Partial<Order> = {}): Order => ({ id, version: 1, dish: `Dish ${id}`, table: 1, served: false, ...change })
const ids = (orders: Order[]) => orders.map((one) => one.id)

describe('what the page knows', () => {
  type Hook = (kitchen: Kitchen) => Order[]
  async function play(hook: Hook, early: number) {
    const kitchen = createKitchen()
    const { result, unmount } = renderHook(() => hook(kitchen))
    // A guest orders while the first copy is on its way.
    await wait(early)
    kitchen.order()
    await wait(1500)
    const gap = ids(result.current)
    kitchen.setWifi(false)
    kitchen.order()
    await wait(500)
    kitchen.setWifi(true)
    await wait(1500)
    const afterBreak = ids(result.current)
    kitchen.serve(1)
    await wait(1500)
    const soup = result.current.filter(({ id }) => id === 1).map(({ served }) => served)
    unmount()
    return { gap, afterBreak, soup }
  }
  test('loading first loses the order in the gap and the one in the break, and shows a served order twice', async () =>
    expect(await play(useOrders1, 200)).toEqual({ gap: [1, 2], afterBreak: [1, 2], soup: [false, true] }))
  test('listening from the start, the copy throws away what came before it, and the break is still a hole', async () =>
    expect(await play(useOrders2, 350)).toEqual({ gap: [1, 2], afterBreak: [1, 2], soup: [true] }))
  const all: [string, Hook][] = [['reading everything again', useReadAgain], ['the recap', useRecap], ['the recommended hook', (kitchen) => useOrders(kitchen).orders]]
  describe.each(all)('%s misses nothing', (_, hook) => {
    test.each([200, 350, 600])('with an order after %i ms', async (early) => {
      const { gap, afterBreak, soup } = await play(hook, early)
      expect([gap, afterBreak.sort(), soup]).toEqual([[1, 2, 3], [1, 2, 3, 4], [true]])
    })
  })
})

test('mergeOrders: twice, too late, in any order, and no new list when nothing is new', () => {
  const known = [order(3, { version: 2, served: true })]
  expect(mergeOrders(known, [order(3), order(3, { version: 2 })])).toBe(known)
  expect(ids(mergeOrders(known, [order(4), order(4), order(1)]))).toEqual([1, 3, 4])
  const news = [order(1), order(1, { version: 2 }), order(2)]
  expect(mergeOrders(mergeOrders([], [news[1]!]), [news[0]!, news[2]!])).toEqual(mergeOrders([], news))
})
test('an order that the server deletes stays with us, because the copy does not mention it', () =>
  expect(ids(mergeOrders([order(1), order(2)], [order(2)]))).toEqual([1, 2]))

test('question: the output of the merge', async () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {})
  await import('./samples/question-merge')
  expect(log).toHaveBeenCalledWith(['Fish 2', 'Soup 1'])
})

test('question: live again, and an order is missing', async () => {
  const kitchen = createKitchen()
  const { result } = renderHook(() => useSpot(kitchen, []))
  await wait(1000)
  kitchen.setWifi(false); kitchen.order(); kitchen.setWifi(true)
  await wait(1000)
  expect(result.current).toEqual({ orders: [], live: true })
})

describe('the status', () => {
  /** A kitchen that answers when the test says so. */
  function byHand() {
    const listeners = new Set<Parameters<Kitchen['listen']>[0]>(), loads: { resolve: (copy: Order[]) => void; reject: (why: Error) => void }[] = []
    const kitchen: Kitchen = {
      loadOrders: () => new Promise((resolve, reject) => { loads.push({ resolve, reject }) }),
      listen: (listener) => { listeners.add(listener); return () => { listeners.delete(listener) } },
    }
    const all = (run: (l: Parameters<Kitchen['listen']>[0]) => void) => act(async () => listeners.forEach(run))
    return { kitchen, listeners, loads, open: () => all((l) => l.onOpen?.()), close: () => all((l) => l.onClose?.()) }
  }
  test('a copy of an earlier connection brings its orders, but does not make the page live', async () => {
    const { kitchen, loads, open, close } = byHand()
    const { result } = renderHook(() => useOrders(kitchen))
    await open(); await close()
    await act(async () => loads[0]!.resolve([order(1)]))
    expect(result.current).toMatchObject({ status: 'offline', orders: [order(1)] })
  })
  test('a copy that fails says so, and “again” starts a new connection', async () => {
    const { kitchen, listeners, loads, open } = byHand()
    const { result, unmount } = renderHook(() => useOrders(kitchen), strict)
    expect(listeners.size).toBe(1)
    await open()
    await act(async () => loads.at(-1)!.reject(new Error('503')))
    expect(result.current.status).toBe('offline')
    act(() => result.current.again())
    await open()
    await act(async () => loads.at(-1)!.resolve([order(1)]))
    expect(result.current).toMatchObject({ status: 'live', orders: [order(1)] })
    unmount()
    expect(listeners.size).toBe(0)
  })
})

test('the playground: an order twice is one line, and a served order leaves', async () => {
  render(<App />)
  await wait(1000)
  fireEvent.click(screen.getByRole('button', { name: 'An order comes twice' }))
  await wait(1000)
  expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Soup, table 4 Served', 'Pasta, table 2 Served', 'Fish, table 5 Served'])
  fireEvent.click(screen.getByRole('button', { name: 'Served: Soup, table 4' }))
  await wait(1000)
  expect(screen.getAllByRole('listitem')).toHaveLength(2)
  fireEvent.click(screen.getByRole('button', { name: 'Cut the Wi-Fi' }))
  expect(screen.getByRole('status')).toHaveTextContent('No connection. New orders may be missing.')
  expect(screen.getByRole('button', { name: 'Served: Pasta, table 2' })).toBeDisabled()
})

test('real events: open, message, error and close reach the listener', async () => {
  class FakeSource {
    static last: FakeSource
    onopen?: () => void; onmessage?: (event: { data: string }) => void; onerror?: () => void
    close = vi.fn()
    constructor(public url: string) { FakeSource.last = this }
  }
  vi.stubGlobal('EventSource', FakeSource)
  const heard: unknown[] = []
  const stop = events.listen({ onOpen: () => heard.push('open'), onMessage: (one) => heard.push(one), onClose: () => heard.push('close') })
  const source = FakeSource.last
  source.onopen!(); source.onmessage!({ data: JSON.stringify(order(1)) }); source.onerror!(); stop()
  expect([source.url, heard, source.close.mock.calls.length]).toEqual(['/api/orders/live', ['open', order(1), 'close'], 1])
  vi.stubGlobal('fetch', async () => new Response('', { status: 503 }))
  await expect(events.loadOrders()).rejects.toThrow('No orders: 503')
  vi.stubGlobal('fetch', async () => Response.json([order(1)]))
  expect(await events.loadOrders()).toEqual([order(1)])
})

class FakeSocket {
  static all: FakeSocket[] = []
  onopen?: () => void; onmessage?: (event: { data: string }) => void; onclose?: (() => void) | null
  close = vi.fn()
  constructor() { FakeSocket.all.push(this) }
}
const socket = () => FakeSocket.all.at(-1)!

describe('mistakes', () => {
  beforeEach(() => { FakeSocket.all = []; vi.stubGlobal('WebSocket', FakeSocket) })

  test('a connection that has gone silent: only the page that waits for signs notices', async () => {
    const silent = async (Line: typeof LiveWrong) => {
      const { unmount } = render(<Line url="ws://kitchen" />)
      act(() => socket().onopen!())
      for (let n = 0; n < 5; n++) { await wait(10_000); act(() => socket().onmessage?.({ data: 'still here' })) }
      expect(screen.getByRole('status')).toHaveTextContent('Live')
      await wait(26_000)
      const says = screen.getByRole('status').textContent
      unmount()
      return says
    }
    expect(await silent(LiveWrong)).toBe('Live')
    expect(await silent(LiveRight)).toBe('No connection')
  })

  test('with the newest first, another order is under the finger', () => {
    const onServe = vi.fn(), first = () => screen.getAllByRole('button', { name: /is served/ })[0]!
    const wrong = render(<MovesWrong orders={[order(1), order(2)]} onServe={onServe} />)
    expect(first()).toHaveTextContent('Dish 2')
    wrong.rerender(<MovesWrong orders={[order(1), order(2), order(3)]} onServe={onServe} />)
    expect(first()).toHaveTextContent('Dish 3')
    wrong.unmount()
    const right = render(<MovesRight orders={[order(1), order(2)]} onServe={onServe} />)
    right.rerender(<MovesRight orders={[order(1), order(2), order(3)]} onServe={onServe} />)
    expect(first()).toHaveTextContent('Dish 2')
    fireEvent.click(screen.getByRole('button', { name: 'Show 1 new' }))
    expect(first()).toHaveTextContent('Dish 3')
  })

  test('only a short line is live, not the whole list', () => {
    const { container, unmount } = render(<AloudWrong orders={[order(1), order(2)]} />)
    expect(container.querySelector('[aria-live="assertive"]')!.children).toHaveLength(2)
    unmount()
    render(<AloudRight orders={[order(1), order(2)]} />)
    expect(screen.getByRole('status')).toHaveTextContent(/^2 orders to cook$/)
    expect(screen.getByRole('list')).not.toHaveAttribute('aria-live')
  })

  test('a hundred messages: a hundred renders, or one', async () => {
    const count = async (hook: (kitchen: Kitchen) => Order[]) => {
      let send: (one: Order) => void = () => {}, renders = 0
      const kitchen: Kitchen = { loadOrders: async () => [], listen: ({ onMessage }) => { send = onMessage; return () => {} } }
      const { result } = renderHook(() => { renders++; return hook(kitchen) })
      renders = 0
      for (let id = 1; id <= 100; id++) act(() => send(order(id)))
      await wait(20)
      expect(result.current).toHaveLength(100)
      return renders
    }
    expect(await count(useFramesWrong)).toBe(100)
    expect(await count(useFramesRight)).toBe(1)
  })

  test('two parts that call the hook open two connections', async () => {
    const connections = async (Header: typeof ManyWrong) => {
      const kitchen = createKitchen(), listen = vi.spyOn(kitchen, 'listen')
      const { unmount } = render(<Header kitchen={kitchen} />)
      await wait(1000)
      expect(screen.getByText('2 orders')).toBeInTheDocument()
      expect(screen.getByText('Next: Soup')).toBeInTheDocument()
      unmount()
      return listen.mock.calls.length
    }
    expect(await connections(ManyWrong)).toBe(2)
    expect(await connections(ManyRight)).toBe(1)
  })

  test('the soup of the day: a socket that has to be opened again, or a question every ten minutes', async () => {
    const wrong = render(<MenuWrong url="ws://menu" />)
    act(() => socket().onclose!())
    await wait(5000)
    expect(FakeSocket.all).toHaveLength(2)
    act(() => socket().onmessage!({ data: 'Tomato' }))
    expect(screen.getByText('Soup of the day: Tomato')).toBeInTheDocument()
    wrong.unmount()
    await wait(60_000)
    expect(FakeSocket.all).toHaveLength(2)
    const loadSoup = vi.fn(async () => 'Leek')
    render(<MenuRight loadSoup={loadSoup} />)
    await wait(0)
    expect(screen.getByText('Soup of the day: Leek')).toBeInTheDocument()
    loadSoup.mockRejectedValueOnce(new Error('offline'))
    await wait(600_000)
    loadSoup.mockResolvedValue('Onion')
    await wait(600_000)
    expect(screen.getByText('Soup of the day: Onion')).toBeInTheDocument()
    expect(loadSoup).toHaveBeenCalledTimes(3)
  })
})
