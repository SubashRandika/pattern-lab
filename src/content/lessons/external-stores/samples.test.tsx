import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { memo, startTransition, useEffect, useState } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { takeRuns } from '@/test/run-log'
import { auction, openRoom, placeBid, type Auction } from './samples/auction'
import { AuctionPage } from './samples/auction-page'
import { AuctionPage as OnTop } from './samples/auction-1'
import { AuctionPage as WithEffects } from './samples/auction-2'
import { createStore } from './samples/create-store'
import { useNarrow } from './samples/use-narrow'
import { useStore } from './samples/use-store'
import { LotRow as ZustandRow, Titles, useAuction } from './samples/with-zustand'
import { WithBids as NewWrong } from './samples/mistake-new-wrong'
import { WithBids as NewRight } from './samples/mistake-new-right'
import { placeBid as placeWrong } from './samples/mistake-place-wrong'
import { placeBid as placeRight } from './samples/mistake-place-right'
import { Details as OneWrong } from './samples/mistake-one-wrong'
import { Details as OneRight } from './samples/mistake-one-right'
import { LotPrice } from './samples/question-bug'
import { placeBid as recapBid, Price } from './samples/recap'

vi.mock('react/jsx-dev-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))
vi.mock('react/jsx-runtime', async (original) => (await import('@/test/run-log')).logRuns(original))

const start: Auction = structuredClone(auction.initial)
beforeEach(() => auction.set(() => structuredClone(start)))
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); vi.unstubAllGlobals() })

const button = (name: string | RegExp) => screen.getByRole('button', { name })
const rowRuns = () => takeRuns().filter((name) => name === 'LotRow').length
/** What React writes in the console while the code runs. */
function errorsOf(run: () => void) {
  const log = vi.spyOn(console, 'error').mockImplementation(() => {})
  let thrown = ''
  try { run() } catch (error) { thrown = String(error) }
  return { thrown, logged: log.mock.calls.flat().map(String).join(' ') }
}

describe('the problem', () => {
  test('with the lots in state at the top, one bid runs every row', () => {
    render(<OnTop />)
    takeRuns()
    act(() => placeBid(7, 110))
    expect(rowRuns()).toBe(200)
  })

  test('with an effect in each row, one bid runs one row', () => {
    render(<WithEffects />)
    takeRuns()
    act(() => placeBid(7, 110))
    expect(rowRuns()).toBe(1)
  })

  test('but a bid before the effect is missed, until the next bid for any lot', () => {
    function Early() {
      useEffect(() => placeBid(3, 500), []) // effects run from the first component on, so this comes first
      return null
    }
    render(<><Early /><WithEffects /></>)
    expect(auction.get().lots[3]!.price).toBe(500)
    expect(screen.getByText('Lot 3: 100 euros')).toBeInTheDocument()
    act(() => placeBid(7, 110))
    expect(screen.getByText('Lot 3: 500 euros')).toBeInTheDocument()
  })
})

describe('a store and its hook', () => {
  test('one bid runs one row, and the parts that show all lots', () => {
    render(<AuctionPage show={12} />)
    expect(screen.getByText('All lots together: 20000 euros')).toBeInTheDocument()
    takeRuns()
    act(() => placeBid(7, 110))
    expect(takeRuns().sort()).toEqual(['Favourite', 'LotRow', 'Total'])
    expect(button(/^Bid 120 for Kite 7$/)).toBeInTheDocument()
    expect(screen.getByText('All lots together: 20010 euros')).toBeInTheDocument()
    expect(screen.getByText('Most bids: Kite 7')).toBeInTheDocument()
  })

  test('a bid for a lot that is not on the page runs only the parts that depend on it', () => {
    render(<AuctionPage show={12} />)
    takeRuns()
    act(() => placeBid(150, 110))
    expect(takeRuns().sort()).toEqual(['Favourite', 'Total'])
  })

  test('a bid that is too low changes nothing, and tells nobody', () => {
    const told = vi.fn()
    const leave = auction.subscribe(told)
    placeBid(7, 90)
    expect(told).not.toHaveBeenCalled()
    placeBid(7, 110)
    expect(told).toHaveBeenCalledTimes(1)
    leave()
    placeBid(7, 120)
    expect(told).toHaveBeenCalledTimes(1)
  })

  test('a click in a row bids, and the room bids by itself until the page closes', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<AuctionPage show={12} />)
    await user.click(button('Bid 110 for Globe 1'))
    expect(button('Bid 120 for Globe 1')).toBeInTheDocument()
    unmount()
    vi.useFakeTimers()
    const close = openRoom(100)
    vi.advanceTimersByTime(250)
    expect(auction.get().lots[1]!.price).toBe(120)
    expect(auction.get().lots[8]!.price).toBe(110)
    close()
    vi.advanceTimersByTime(1000)
    expect(Object.values(auction.get().lots).reduce((sum, lot) => sum + lot.bids, 0)).toBe(3)
  })

  test('a bid between the first render and the subscription is shown', () => {
    function Early() {
      useEffect(() => placeBid(3, 500), [])
      return null
    }
    render(<><Early /><AuctionPage show={12} /></>)
    expect(button(/^Bid 510/)).toBeInTheDocument()
  })
})

describe('one page, one value', () => {
  /** Renders slow rows in a transition, and places a bid in the middle. Returns the prices the page ends with. */
  async function pricesAfterBid(usePrice: () => number) {
    const environment = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
    environment.IS_REACT_ACT_ENVIRONMENT = false
    const Row = memo(function Row() {
      const price = usePrice()
      const end = performance.now() + 12
      while (performance.now() < end) { /* a slow row, so that React pauses after each one */ }
      return <li>{price}</li>
    })
    let show = () => {}
    function Page() {
      const [open, setOpen] = useState(false)
      show = () => startTransition(() => setOpen(true))
      return <ul>{open && Array.from({ length: 12 }, (_, i) => <Row key={i} />)}</ul>
    }
    const box = document.createElement('div')
    const root = createRoot(box)
    root.render(<Page />)
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
    await wait(50)
    show()
    await wait(45)
    placeBid(7, 500)
    await wait(700)
    const prices = [...box.querySelectorAll('li')].map((row) => row.textContent)
    root.unmount()
    await wait(20)
    environment.IS_REACT_ACT_ENVIRONMENT = true
    return prices
  }

  test('read in render with an effect, one lot has two prices; with useSyncExternalStore it has one', { timeout: 15_000 }, async () => {
    const read = () => auction.get().lots[7]!.price
    const withEffect = await pricesAfterBid(function usePrice() {
      const [price, setPrice] = useState(read)
      useEffect(() => auction.subscribe(() => setPrice(read())), [])
      return price
    })
    expect(withEffect).toHaveLength(12)
    expect(new Set(withEffect)).toEqual(new Set(['100', '500']))
    auction.set(() => structuredClone(start))
    const withStore = await pricesAfterBid(function usePrice() { return useStore(auction, (state) => state.lots[7]!.price) })
    expect(withStore).toEqual(Array(12).fill('500'))
  })

  test('a transition does not hold a store back', () => {
    const seen: string[] = []
    let choose: (tab: string) => void = () => {}
    function Price() {
      const price = useStore(auction, (state) => state.lots[7]!.price)
      const [tab, setTab] = useState('first')
      choose = setTab
      seen.push(`${price} ${tab}`)
      return null
    }
    render(<Price />)
    seen.length = 0
    act(() => startTransition(() => { placeBid(7, 110); choose('second') }))
    expect(seen).toEqual(['110 first', '110 second'])
  })
})

describe('on the server', () => {
  test('the page starts with the state the store began with, and then shows the current one', async () => {
    const Price = () => <p>{useStore(auction, (state) => state.lots[7]!.price)}</p>
    placeBid(7, 300)
    const html = renderToString(<Price />)
    expect(html).toBe('<p>100</p>')
    const box = document.createElement('div')
    box.innerHTML = html
    const recovered = vi.fn()
    const root = await act(async () => hydrateRoot(box, <Price />, { onRecoverableError: recovered }))
    expect(box.textContent).toBe('300')
    expect(recovered).not.toHaveBeenCalled()
    act(() => root.unmount())
  })

  test('without a value for the server, React throws', () => {
    expect(errorsOf(() => { renderToString(<LotPrice id={7} />) }).thrown).toContain('Missing getServerSnapshot')
  })
})

test('a value of the browser: the page follows the width of the window', () => {
  let matches = false
  const listeners = new Set<() => void>()
  vi.stubGlobal('matchMedia', () => ({
    get matches() { return matches },
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  }))
  const Menu = () => <p>{useNarrow() ? 'narrow' : 'wide'}</p>
  const { unmount } = render(<Menu />)
  expect(screen.getByText('wide')).toBeInTheDocument()
  matches = true
  act(() => listeners.forEach((tell) => tell()))
  expect(screen.getByText('narrow')).toBeInTheDocument()
  unmount()
  expect(listeners.size).toBe(0)
  expect(renderToString(<Menu />)).toBe('<p>wide</p>')
})

test('the recap', () => {
  render(<Price />)
  act(() => recapBid(120))
  expect(screen.getByText('120 euros')).toBeInTheDocument()
})

describe('mistakes', () => {
  test('choosing a new array each time never settles', () => {
    const { thrown, logged } = errorsOf(() => render(<NewWrong />))
    expect(logged).toContain('The result of getSnapshot should be cached to avoid an infinite loop')
    expect(thrown).toContain('Maximum update depth exceeded')
    vi.restoreAllMocks()
    render(<NewRight />)
    act(() => placeBid(7, 110))
    expect(screen.getByText('1 lots have a bid')).toBeInTheDocument()
  })

  test('a lot changed in place shows nothing', () => {
    render(<AuctionPage show={12} />)
    act(() => placeWrong(7, 110))
    expect(auction.get().lots[7]!.price).toBe(110)
    expect(button(/for Kite 7$/)).toHaveTextContent('Bid 110')
    act(() => placeRight(7, 130))
    expect(button(/for Kite 7$/)).toHaveTextContent('Bid 140')
  })

  test('a store for one part is shared by all of them', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<><OneWrong text="Oak, 1890" /><OneWrong text="Glass, 1950" /></>)
    await user.click(screen.getAllByRole('button')[0]!)
    expect(screen.getByText('Glass, 1950')).toBeInTheDocument()
    unmount()
    render(<><OneRight text="Oak, 1890" /><OneRight text="Glass, 1950" /></>)
    await user.click(screen.getAllByRole('button')[0]!)
    expect(screen.getByText('Oak, 1890')).toBeInTheDocument()
    expect(screen.queryByText('Glass, 1950')).toBe(null)
  })

  test('the question: a subscribe function written in the component subscribes at every render', async () => {
    const subscribe = vi.spyOn(auction, 'subscribe')
    const user = userEvent.setup()
    render(<LotPrice id={7} />)
    await user.click(screen.getByRole('button'))
    await user.click(screen.getByRole('button'))
    expect(subscribe).toHaveBeenCalledTimes(3)
    subscribe.mockClear()
    const store = createStore(1)
    const steady = vi.spyOn(store, 'subscribe')
    const Steady = () => {
      const [n, setN] = useState(0)
      return <button onClick={() => setN(n + 1)}>steady {useStore(store, (x) => x)}</button>
    }
    render(<Steady />)
    await user.click(button('steady 1'))
    expect(steady).toHaveBeenCalledTimes(1)
  })
})

// After the mistakes, because React writes its warning about new snapshots only once.
describe('with Zustand', () => {
  test('a bid runs the row that shows the lot, and the list of titles stays as it was', async () => {
    const user = userEvent.setup()
    render(<><ZustandRow id={1} /><ZustandRow id={2} /><Titles /></>)
    takeRuns()
    await user.click(button('Bid for Clock'))
    expect(screen.getByText(/Clock: 110/)).toBeInTheDocument()
    expect(takeRuns()).toEqual(['LotRow'])
  })

  test('without useShallow, a new array breaks the page here too', () => {
    const Titles = () => <p>{useAuction((state) => Object.values(state.lots).map((lot) => lot.title)).join()}</p>
    expect(errorsOf(() => render(<Titles />)).thrown).toContain('Maximum update depth exceeded')
  })
})
